export type ToolId =
  | "report-diagram"
  | "word-fix"
  | "material-structure"
  | "table-cleaner"
  | "prototype-brief";

export type ToolConfig = {
  id: ToolId;
  title: string;
  shortTitle: string;
  tagline: string;
  problem: string;
  outcome: string;
  audience: string;
  route: string;
  icon: "waypoints" | "file-text" | "clipboard-list" | "table" | "layout";
  accent: string;
  placeholder: string;
  scenarios: string[];
  examples: string[];
  xiaohongshuTitles: string[];
  conversion: string;
};

export const tools: ToolConfig[] = [
  {
    id: "report-diagram",
    title: "文字转汇报图提示器",
    shortTitle: "文字转汇报图",
    tagline: "粘贴一段材料，生成汇报结构、图表建议和 Mermaid 图。",
    problem: "工作总结、会议纪要、调研材料全是字，PPT里缺一张能看懂的图。",
    outcome: "得到汇报小标题、图表类型、Mermaid 结构图和 PPT 可用说明。",
    audience: "白领 / 事业编 / 老师",
    route: "/tools/report-diagram",
    icon: "waypoints",
    accent: "ink",
    placeholder:
      "粘贴一段工作总结、会议纪要、调研材料或教学流程。例如：本月完成了三项重点工作……",
    scenarios: ["工作总结", "会议纪要", "调研报告", "教学流程", "PPT汇报"],
    examples: [
      "一段工作总结，怎么变成领导爱看的汇报图",
      "会议纪要怎么一键变成流程图和待办表",
      "PPT没图怎么办？把文字先变成汇报图"
    ],
    xiaohongshuTitles: [
      "一段工作总结，怎么变成领导爱看的汇报图",
      "会议纪要怎么一键变成流程图和待办表",
      "调研报告别全是字，AI转成问题-原因-建议图",
      "老师教学流程，也能一键变成课堂结构图",
      "PPT没图怎么办？把文字先变成汇报图"
    ],
    conversion: "需要批量汇报图模板，可以回小红书主页看「汇报图」资料包。"
  },
  {
    id: "word-fix",
    title: "Word排版急救诊断器",
    shortTitle: "Word排版急救",
    tagline: "描述 Word 问题，先定位原因，再给修复顺序。",
    problem: "乱码、目录不显示、编号乱、标题样式失效，手动调越改越乱。",
    outcome: "得到排查清单、修复步骤、风险提醒和可复制提示词。",
    audience: "白领 / 事业编 / 老师",
    route: "/tools/word-fix",
    icon: "file-text",
    accent: "red",
    placeholder:
      "描述你的 Word 问题。例如：复制 PDF 到 Word 后字体乱码，目录无法自动生成，多级编号全乱……",
    scenarios: ["乱码", "目录", "编号", "标题样式", "页眉页脚"],
    examples: [
      "Word格式乱到崩溃？我做了个排版急救工具",
      "Word目录生成不了，先检查这3个地方",
      "论文/材料复制后乱码，我用这个方法修好了"
    ],
    xiaohongshuTitles: [
      "Word格式乱到崩溃？我做了个排版急救工具",
      "Word目录生成不了，先检查这3个地方",
      "编号一改全乱？Word自动编号急救方法",
      "论文/材料复制后乱码，我用这个方法修好了",
      "领导要正式版材料，Word排版别再手动调"
    ],
    conversion: "复杂文档可以回小红书主页私信「Word急救」，做一对一排查。"
  },
  {
    id: "material-structure",
    title: "正式材料结构生成器",
    shortTitle: "正式材料结构",
    tagline: "先搭正式材料骨架，再补正文和数据。",
    problem: "直接让 AI 写总结、方案、汇报，很容易空泛、不像正式材料。",
    outcome: "得到标题、一级二级结构、每部分写作要点和正式表达建议。",
    audience: "事业编 / 白领 / 老师",
    route: "/tools/material-structure",
    icon: "clipboard-list",
    accent: "blue",
    placeholder:
      "输入材料主题、已知素材或领导要求。例如：要写一份年度工作总结，主要做了培训、数据整理、活动组织……",
    scenarios: ["年度总结", "会议汇报", "活动方案", "调研报告", "课题申报"],
    examples: [
      "DeepSeek能生成PDF，但正式材料结构才是关键",
      "把会议内容变成一份正式汇报材料",
      "年度总结别直接让AI写，先生成这套结构"
    ],
    xiaohongshuTitles: [
      "DeepSeek能生成PDF，但正式材料结构才是关键",
      "把会议内容变成一份正式汇报材料",
      "活动方案不会写？AI先搭正式框架",
      "年度总结别直接让AI写，先生成这套结构",
      "调研报告从0到1，先让AI列问题框架"
    ],
    conversion: "需要完整材料模板，可以回小红书主页看「AI写材料」资料包。"
  },
  {
    id: "table-cleaner",
    title: "表格清洗步骤生成器",
    shortTitle: "表格清洗",
    tagline: "把乱表格先整理成可清洗、可统计的结构。",
    problem: "截图表、纸质表识别后字段错位，表头混乱，不能直接统计。",
    outcome: "得到字段规范、清洗步骤、Excel 操作建议和异常检查点。",
    audience: "白领 / 老师 / 事业编",
    route: "/tools/table-cleaner",
    icon: "table",
    accent: "green",
    placeholder:
      "粘贴识别后的表格文本、CSV 或描述问题。例如：截图表识别后字段错位，姓名/班级/成绩混在一列……",
    scenarios: ["截图转表", "纸质表转Excel", "字段规范", "多表合并", "学生名单"],
    examples: [
      "纸质表转Excel后格式乱？我做了个清洗助手",
      "领导发来一张截图表，怎么变成可用Excel",
      "Excel表头乱七八糟，AI帮你整理成规范字段"
    ],
    xiaohongshuTitles: [
      "纸质表转Excel后格式乱？我做了个清洗助手",
      "领导发来一张截图表，怎么变成可用Excel",
      "Excel表头乱七八糟，AI帮你整理成规范字段",
      "老师学生名单表太乱？先用AI整理字段",
      "多张表合并前，先让AI做这一步"
    ],
    conversion: "复杂表格可以回小红书主页私信「表格清洗」，评估是否能做自动化脚本。"
  },
  {
    id: "prototype-brief",
    title: "原型图需求转页面结构工具",
    shortTitle: "需求转原型",
    tagline: "把一句想法拆成页面、模块、流程和 HTML 草稿。",
    problem: "有小工具或产品想法，但不知道第一版页面该长什么样。",
    outcome: "得到页面列表、功能模块、用户流程和最小 HTML 原型草稿。",
    audience: "白领 / AI副业人群 / 中小团队",
    route: "/tools/prototype-brief",
    icon: "layout",
    accent: "purple",
    placeholder:
      "输入一个小工具或产品想法。例如：我想做一个老师批量生成期末评语的小网站……",
    scenarios: ["小工具MVP", "老板需求", "页面结构", "功能清单", "HTML草稿"],
    examples: [
      "不会画原型图？把想法丢进去生成页面结构",
      "老板一句话需求，怎么变成产品原型",
      "做小工具前，先让AI生成最小页面原型"
    ],
    xiaohongshuTitles: [
      "不会画原型图？把想法丢进去生成页面结构",
      "老板一句话需求，怎么变成产品原型",
      "做小工具前，先让AI生成最小页面原型",
      "从小红书痛点到网页工具，我是这样拆原型的",
      "别一上来写代码，先生成这张功能清单"
    ],
    conversion: "需要把原型做成小插件，可以回小红书主页私信「小工具」。"
  }
];

export function getTool(id: string) {
  return tools.find((tool) => tool.id === id);
}
