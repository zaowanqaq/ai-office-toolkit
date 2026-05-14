# AI办公急救工具箱

一个用于小红书引流验证的 AI 办公轻工具合集。V1 包含 5 个工具：

- 文字转汇报图提示器
- Word 排版急救诊断器
- 正式材料结构生成器
- 表格清洗步骤生成器
- 原型图需求转页面结构工具

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 环境变量

```bash
OPENAI_API_KEY=sk-...
```

未配置 `OPENAI_API_KEY` 时，接口会返回本地模板结果，方便先验证页面、路由和部署。

## Vercel 部署

1. 推送代码到 GitHub 仓库。
2. 在 Vercel 导入该仓库。
3. 配置 `OPENAI_API_KEY`。
4. 部署后开启 Vercel Analytics 或使用访问日志观察工具使用情况。
