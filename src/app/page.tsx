import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  LayoutTemplate,
  Table2,
  Waypoints
} from "lucide-react";

import { tools } from "@/lib/tools";

const icons = {
  waypoints: Waypoints,
  "file-text": FileText,
  "clipboard-list": ClipboardList,
  table: Table2,
  layout: LayoutTemplate
};

export default function Home() {
  const hitCases = [
    {
      label: "AI文字转图表",
      title: "一段工作总结，变成领导能看懂的汇报图",
      tool: "文字转汇报图",
      href: "/tools/report-diagram"
    },
    {
      label: "Word乱码/排版",
      title: "先定位目录、编号、样式问题，再按顺序修",
      tool: "Word排版急救",
      href: "/tools/word-fix"
    },
    {
      label: "DeepSeek生成PDF",
      title: "真正难的是正式材料结构，不是导出按钮",
      tool: "正式材料结构",
      href: "/tools/material-structure"
    }
  ];

  return (
    <main className="page-shell">
      <nav className="top-nav">
        <Link href="/" className="brand">
          <span className="brand-mark">AI</span>
          <span>办公工具箱</span>
        </Link>
        <div className="nav-links">
          <a href="#tools">工具</a>
          <span>老师 / 事业编 / 白领</span>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Validated pain points, usable tools</p>
          <h1>
            把爆过的办公痛点，做成能直接用的<span className="nowrap">小工具</span>
          </h1>
          <p className="hero-text">
            适合老师、事业编、白领：汇报图、Word排版、材料结构、表格清洗、原型拆解。
          </p>
          <div className="hero-actions">
            <Link href="/tools/report-diagram" className="primary-link">
              先试文字转汇报图
              <ArrowRight size={18} />
            </Link>
            <a href="#tools" className="secondary-link">查看全部工具</a>
          </div>
        </div>
        <div className="hero-panel" aria-label="爆款案例">
          <div className="panel-title">爆款痛点案例</div>
          {hitCases.map((item) => (
            <Link href={item.href} key={item.label} className="case-card">
              <span>{item.label}</span>
              <strong>{item.title}</strong>
              <small>{item.tool} <ArrowRight size={14} /></small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-title" id="tools">
        <p className="eyebrow">Tools</p>
        <h2>5 个首版工具</h2>
      </section>

      <section className="tool-grid" aria-label="工具列表">
        {tools.map((tool) => {
          const Icon = icons[tool.icon];
          return (
            <Link href={tool.route} key={tool.id} className={`tool-card ${tool.accent}`}>
              <div className="tool-card-top">
                <span className="icon-box">
                  <Icon size={22} />
                </span>
                <span className="audience">{tool.audience}</span>
              </div>
              <div className="tool-card-body">
                <h3>{tool.shortTitle}</h3>
                <p>{tool.problem}</p>
              </div>
              <div className="tool-card-footer">
                <span>{tool.outcome}</span>
                <ArrowRight size={18} />
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
