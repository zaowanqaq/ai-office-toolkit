"use client";

import { useEffect, useId, useState } from "react";

type MermaidPreviewProps = {
  code?: string;
};

export function MermaidPreview({ code }: MermaidPreviewProps) {
  const id = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function renderMermaid() {
      setSvg("");
      setError("");

      if (!code?.trim()) return;

      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            primaryColor: "#f7efe2",
            primaryTextColor: "#1e1c18",
            primaryBorderColor: "#1e1c18",
            lineColor: "#4a443b",
            secondaryColor: "#e9f1e4",
            tertiaryColor: "#f8d9cf"
          }
        });
        const result = await mermaid.render(`diagram-${id}`, code);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setError("图表渲染失败，已保留 Mermaid 代码，可复制到其他工具继续使用。");
      }
    }

    renderMermaid();

    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (!code?.trim()) return null;

  return (
    <div className="mermaid-panel">
      <div className="section-heading">图表预览</div>
      {svg ? (
        <div className="mermaid-canvas" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <pre className="code-block">{code}</pre>
      )}
      {error ? <p className="inline-error">{error}</p> : null}
    </div>
  );
}
