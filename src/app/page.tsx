import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  LayoutTemplate,
  MousePointerClick,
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
          <p className="eyebrow">Text in. Work-ready structure out.</p>
          <h1>
            把一段办公文字，变成能直接交付的<span className="nowrap">图和结构</span>
          </h1>
          <p className="hero-text">
            面向老师、事业编、白领的 AI 办公画布：粘贴材料，生成汇报图、正式材料结构、表格清洗步骤和原型页面骨架。
          </p>
          <div className="hero-actions">
            <Link href="/tools/report-diagram" className="primary-link">
              先试文字转汇报图
              <ArrowRight size={18} />
            </Link>
            <a href="#tools" className="secondary-link">查看全部工具</a>
          </div>
        </div>
        <div className="hero-board" aria-label="办公文字转结构预览">
          <div className="board-toolbar">
            <span className="board-dot red-dot" />
            <span className="board-dot yellow-dot" />
            <span className="board-dot green-dot" />
            <strong>工作总结 → 汇报图</strong>
          </div>
          <div className="board-stage">
            <div className="text-tile">
              <span>输入材料</span>
              <p>本月完成培训组织、数据整理、活动复盘三项工作，需要做成汇报图。</p>
            </div>
            <div className="spark-path">
              <MousePointerClick size={18} />
              一键整理
            </div>
            <div className="diagram-preview">
              <div className="diagram-node main-node">工作总结</div>
              <div className="diagram-row">
                <div className="diagram-node blue-node">培训组织</div>
                <div className="diagram-node green-node">数据整理</div>
                <div className="diagram-node orange-node">活动复盘</div>
              </div>
              <div className="diagram-line" />
            </div>
          </div>
          <div className="hit-strip">
            {hitCases.map((item) => (
              <Link href={item.href} key={item.label} className="mini-case">
                <span>{item.label}</span>
                <strong>{item.tool}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-title" id="tools">
        <p className="eyebrow">Tools</p>
        <h2>选择一个办公场景</h2>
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
