"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Clipboard,
  ClipboardList,
  FileText,
  LayoutTemplate,
  Loader2,
  Sparkles,
  Table2,
  Waypoints
} from "lucide-react";
import Link from "next/link";

import type { GenerateResponse } from "@/lib/generation";
import type { ToolConfig } from "@/lib/tools";
import { MermaidPreview } from "@/components/MermaidPreview";

type ToolRunnerProps = {
  tool: ToolConfig;
};

const icons = {
  waypoints: Waypoints,
  "file-text": FileText,
  "clipboard-list": ClipboardList,
  table: Table2,
  layout: LayoutTemplate
};

export function ToolRunner({ tool }: ToolRunnerProps) {
  const [scenario, setScenario] = useState(tool.scenarios[0]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputHint = useMemo(() => {
    if (input.length === 0) return "还没输入内容";
    if (input.length < 12) return "内容偏短，建议再补一点上下文";
    return `${input.length} 字，适合生成`;
  }, [input]);

  async function handleGenerate() {
    setCopied(false);
    setError("");
    setResult(null);

    if (input.trim().length < 4) {
      setError("先输入一点具体内容，越具体，结果越能直接用。");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: tool.id,
          scenario,
          input
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "生成失败");
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    if (!result) return;
    const text = result.copyText || result.resultMarkdown;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
  }

  const Icon = icons[tool.icon];
  const exampleInputs = {
    "report-diagram": [
      "本月完成培训组织、数据整理、活动复盘三项工作，需要做成汇报图。",
      "这次调研发现三个问题：流程慢、材料散、反馈不及时。想做成问题-原因-建议图。"
    ],
    "word-fix": [
      "Word目录生成不了，标题看起来是标题，但自动目录没有内容。",
      "复制PDF文字到Word后格式很乱，编号也全乱了，想先知道怎么修。"
    ],
    "material-structure": [
      "要写一份年度工作总结，主要做了培训、数据整理、活动组织和材料归档。",
      "领导让我写活动方案，需要有背景、流程、分工、风险预案。"
    ],
    "table-cleaner": [
      "姓名 班级 分数 备注\\n张三 一班 89 缺一次作业\\n李四 二班 92 表现稳定",
      "截图表识别后姓名和班级混在一列，日期格式也不统一，需要整理成Excel。"
    ],
    "prototype-brief": [
      "我想做一个老师批量生成期末评语的小网站，可以输入学生特点后生成评语。",
      "我想做一个把工作总结转成汇报图的小工具，用户粘贴文字后生成结构图。"
    ]
  }[tool.id];

  return (
    <main className="tool-page">
      <nav className="top-nav">
        <Link href="/" className="brand">
          <span className="brand-mark">AI</span>
          <span>办公工具箱</span>
        </Link>
        <div className="nav-links">
          <span>V1 在线工具</span>
        </div>
      </nav>

      <header className="tool-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} />
          返回
        </Link>
        <div className={`tool-title-mark ${tool.accent}`}>
          <Icon size={24} />
        </div>
        <div>
          <p className="eyebrow">{tool.audience} · 从原始文字到可交付结构</p>
          <h1>{tool.title}</h1>
          <p>{tool.outcome}</p>
        </div>
        <span className="status-badge">Free · Beta</span>
      </header>

      <section className="runner-layout">
        <div className="input-panel">
          <div className="section-heading">Paste Text</div>
          <label className="field-label" htmlFor="scenario">
            场景
          </label>
          <div className="segmented" id="scenario">
            {tool.scenarios.map((item) => (
              <button
                type="button"
                key={item}
                className={item === scenario ? "active" : ""}
                onClick={() => setScenario(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="field-label" htmlFor="tool-input">
            具体内容
          </label>
          <textarea
            id="tool-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={tool.placeholder}
            rows={14}
          />
          <div className="input-meta">{inputHint}</div>
          {error ? <p className="inline-error">{error}</p> : null}
          <button className="generate-button" type="button" onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 className="spin" size={18} /> : <Sparkles size={18} />}
            {loading ? "生成中" : "一键生成"}
          </button>
        </div>

        <div className="result-panel">
          <div className="result-top">
            <div>
              <div className="section-heading">Generated Canvas</div>
              <h2>{result?.title || "生成后会显示可复制结果"}</h2>
              <p>{result?.summary || "先选场景，再粘贴具体内容。结果会尽量按可复制、可落地的格式输出。"}</p>
            </div>
            <button className="copy-button" type="button" onClick={copyResult} disabled={!result}>
              <Clipboard size={17} />
              {copied ? "已复制" : "复制"}
            </button>
          </div>

          {result ? (
            <>
              <MermaidPreview code={result.mermaidCode} />
              <pre className="markdown-output">{result.resultMarkdown}</pre>
              <div className="conversion-box">{tool.conversion}</div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-title">试一个案例</div>
              {exampleInputs.map((example) => (
                <button key={example} type="button" onClick={() => setInput(example)}>
                  {example}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
