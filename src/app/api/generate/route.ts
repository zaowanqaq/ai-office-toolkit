import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = requestSchema.parse(body);
    const tool = getTool(data.toolId);

    if (!tool) {
      return NextResponse.json({ error: "未知工具" }, { status: 404 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(buildFallbackResult(data));
    }

    const { text } = await generateText({
      model: openai("gpt-4o-mini"),
      temperature: 0.4,
      prompt: buildPrompt(data)
    });

    const parsed = extractJson(text);
    const fallback = buildFallbackResult(data);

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
