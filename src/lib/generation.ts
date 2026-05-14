import type { ToolId } from "@/lib/tools";

export type GenerateRequest = {
  toolId: ToolId;
  scenario: string;
  input: string;
  options?: Record<string, string | boolean | number>;
};

export type GenerateResponse = {
  title: string;
  summary: string;
  resultMarkdown: string;
  copyText: string;
  mermaidCode?: string;
};

const fallbackMermaid = `flowchart TD
  A["原始材料"] --> B["提炼核心问题"]
  B --> C["拆成结构层级"]
  C --> D["生成汇报表达"]
  D --> E["复制到PPT或文档"]`;

export function buildFallbackResult(request: GenerateRequest): GenerateResponse {
  const trimmed = request.input.trim();
  const preview = trimmed.length > 80 ? `${trimmed.slice(0, 80)}...` : trimmed;

  if (request.toolId === "report-diagram") {
    const resultMarkdown = `## 推荐图表

- 类型：问题-动作-结果结构图
- 适用：${request.scenario}
- 使用方式：复制 Mermaid 代码到支持 Mermaid 的工具，或按层级手动画到 PPT。

## 汇报小标题

1. 从零散信息中提炼出核心问题
2. 将执行动作拆成可展示流程
3. 用结果指标收束汇报重点

## PPT 可用说明

把每个节点改成你的真实业务词，保留“输入-处理-输出”的结构。原始内容：${preview}`;

    return {
      title: "已生成一版汇报图结构",
      summary: "适合先放进 PPT 做结构占位，再替换成真实业务词。",
      resultMarkdown,
      copyText: `${resultMarkdown}\n\n${fallbackMermaid}`,
      mermaidCode: fallbackMermaid
    };
  }

  if (request.toolId === "word-fix") {
    const resultMarkdown = `## 排查结论

你的问题更像是「${request.scenario}」类型。先不要整篇手动重排，按下面顺序处理。

## 修复步骤

1. 另存副本，避免破坏原文件。
2. 清除异常格式：选中文本后使用“清除所有格式”。
3. 重新套用标题样式、正文样式和编号规则。
4. 如果是目录问题，先修标题样式，再重新生成目录。
5. 如果是页眉页脚问题，优先检查分节符。

## 可复制提示词

请根据我描述的 Word 问题，给出按风险排序的修复步骤。问题描述：${preview}`;

    return {
      title: "已生成 Word 急救清单",
      summary: "先定位问题类型，再按步骤修，避免越改越乱。",
      resultMarkdown,
      copyText: resultMarkdown
    };
  }

  if (request.toolId === "material-structure") {
    const resultMarkdown = `## 正式材料标题建议

关于${request.scenario}工作的情况汇报

## 一级结构

一、背景与目标
二、主要做法
三、阶段成效
四、存在问题
五、下一步计划

## 写作提醒

- 每一节先写结论，再补事实。
- 少写“做了什么”，多写“解决了什么问题”。
- 能量化就加数量、频次、覆盖范围。

## 基于素材

${preview}`;

    return {
      title: "已生成正式材料结构",
      summary: "适合作为初稿骨架，再逐段补充真实数据和案例。",
      resultMarkdown,
      copyText: resultMarkdown
    };
  }

  if (request.toolId === "table-cleaner") {
    const resultMarkdown = `## 字段规范建议

- 姓名/对象：统一为文本
- 时间：统一为 yyyy-MM-dd
- 数值：去掉单位后单独成列
- 备注：保留原始说明，避免信息丢失

## 清洗步骤

1. 先识别表头，删除重复标题行。
2. 拆分混合字段，例如“姓名+班级”“金额+单位”。
3. 统一空值、日期、数字格式。
4. 再做排序、筛选、统计。

## Excel/AI 提示词

请把下面这段表格文本整理成规范字段，并指出需要人工确认的异常值：${preview}`;

    return {
      title: "已生成表格清洗步骤",
      summary: "适合先处理识别后的乱表格，后续再导入 Excel。",
      resultMarkdown,
      copyText: resultMarkdown
    };
  }

  const resultMarkdown = `## 页面列表

1. 首页：说明工具价值，提供主要入口
2. 输入页：收集用户需求和必要参数
3. 结果页：展示生成结果、复制按钮和下一步建议

## 功能模块

- 场景选择
- 文本输入
- 一键生成
- 结果复制
- 转化提示

## 用户流程

进入页面 -> 选择场景 -> 输入需求 -> 生成结构 -> 复制或咨询定制

## HTML 草稿

\`\`\`html
<main>
  <section>
    <h1>${request.scenario}工具</h1>
    <textarea placeholder="输入你的需求"></textarea>
    <button>生成页面结构</button>
  </section>
</main>
\`\`\`

原始想法：${preview}`;

  return {
    title: "已生成最小原型结构",
    summary: "适合先做 MVP 页面，再决定是否进入代码实现。",
    resultMarkdown,
    copyText: resultMarkdown
  };
}

export function buildPrompt(request: GenerateRequest) {
  const base = `你是一个面向老师、事业编、白领的 AI 办公工具。请只输出可执行、可复制、不要空泛。场景：${request.scenario}。用户输入：${request.input}`;

  const instructions: Record<ToolId, string> = {
    "report-diagram":
      "输出推荐图表类型、3-5个汇报小标题、PPT可用说明，并给出一段合法 Mermaid flowchart TD 代码。",
    "word-fix":
      "输出排查结论、按顺序的修复步骤、风险提醒、可复制给AI的排版修复提示词。不要要求用户上传文件。",
    "material-structure":
      "输出正式材料标题、一级/二级结构、每部分写作要点、正式表达建议。",
    "table-cleaner":
      "输出字段规范建议、清洗步骤、Excel公式或操作建议、需要人工确认的异常点。",
    "prototype-brief":
      "输出页面列表、功能模块、用户流程、简单HTML草稿。不要做复杂画布编辑器。"
  };

  return `${base}\n\n${instructions[request.toolId]}\n\n请返回 JSON：{ "title": string, "summary": string, "resultMarkdown": string, "copyText": string, "mermaidCode"?: string }`;
}
