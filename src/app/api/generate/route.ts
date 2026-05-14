import { NextResponse } from "next/server";
import { z } from "zod";

import {
  buildFallbackResult,
  buildPrompt,
  type GenerateResponse
} from "@/lib/generation";
import { getTool } from "@/lib/tools";

const requestSchema = z.object({
  toolId: z.enum([
    "report-diagram",
    "word-fix",
    "material-structure",
    "table-cleaner",
    "prototype-brief"
  ]),
  scenario: z.string().min(1).max(80),
  input: z.string().min(4).max(8000),
  options: z.record(z.union([z.string(), z.boolean(), z.number()])).optional()
});

function extractJson(text: string) {
  const fenced = text.match(/```json\s*([\s\S]*?)```/i);
  const raw = fenced?.[1] ?? text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("No JSON object found");
  }
  return JSON.parse(raw.slice(start, end + 1)) as Partial<GenerateResponse>;
}

function getModelConfig() {
  const provider = process.env.AI_PROVIDER?.toLowerCase();
  const useNvidia =
    provider === "nvidia" ||
    (!process.env.OPENAI_API_KEY && Boolean(process.env.NVIDIA_API_KEY));

  if (useNvidia && process.env.NVIDIA_API_KEY) {
    return {
      apiKey: process.env.NVIDIA_API_KEY,
      baseUrl: process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1",
      model: process.env.NVIDIA_MODEL || "meta/llama-3.1-70b-instruct"
    };
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      apiKey: process.env.OPENAI_API_KEY,
      baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
      model: process.env.OPENAI_MODEL || "gpt-4o-mini"
    };
  }

  return null;
}

async function generateWithChatCompletion(prompt: string) {
  const config = getModelConfig();

  if (!config) {
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    Number(process.env.AI_TIMEOUT_MS || 50000)
  );

  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json"
    },
    signal: controller.signal,
    body: JSON.stringify({
      model: config.model,
      temperature: 0.4,
      max_tokens: Number(process.env.AI_MAX_TOKENS || 1800),
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    })
  }).finally(() => clearTimeout(timeout));

  if (!response.ok) {
    throw new Error(`Model request failed: ${response.status} ${await response.text()}`);
  }

  const json = (await response.json()) as {
    choices?: Array<{
      text?: string;
      message?: { content?: string | Array<{ text?: string; type?: string }> };
    }>;
  };
  const content = json.choices?.[0]?.message?.content;
  const text =
    typeof content === "string"
      ? content
      : content?.map((item) => item.text || "").join("") || json.choices?.[0]?.text;

  if (!text) {
    throw new Error("Model response did not include text content");
  }

  return text;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = requestSchema.parse(body);
    const tool = getTool(data.toolId);

    if (!tool) {
      return NextResponse.json({ error: "未知工具" }, { status: 404 });
    }

    const fallback = buildFallbackResult(data);
    let text: string | null = null;

    try {
      text = await generateWithChatCompletion(buildPrompt(data));
    } catch (error) {
      console.error(error);
      return NextResponse.json(fallback);
    }

    if (!text) {
      return NextResponse.json(fallback);
    }

    let parsed: Partial<GenerateResponse>;

    try {
      parsed = extractJson(text);
    } catch (error) {
      console.error(error);
      return NextResponse.json(fallback);
    }

    return NextResponse.json({
      title: parsed.title || fallback.title,
      summary: parsed.summary || fallback.summary,
      resultMarkdown: parsed.resultMarkdown || fallback.resultMarkdown,
      copyText: parsed.copyText || parsed.resultMarkdown || fallback.copyText,
      mermaidCode: parsed.mermaidCode || fallback.mermaidCode
    } satisfies GenerateResponse);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "输入太短、太长，或工具参数不正确。" },
        { status: 400 }
      );
    }

    console.error(error);
    return NextResponse.json(
      { error: "生成失败，请稍后重试，或先复制输入内容备用。" },
      { status: 500 }
    );
  }
}
