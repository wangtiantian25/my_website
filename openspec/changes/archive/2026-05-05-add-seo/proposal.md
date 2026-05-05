## Why

当前个人品牌站已经具备基础页面结构和内容展示能力，但还缺少搜索引擎和社交身份识别所需的基础 SEO 配置，站点在搜索结果中的可理解性和可收录性还不够完整。现在补上页面元信息、语义化结构检查和 `robots.txt`，可以为后续索引、展示摘要和品牌识别打下基础。

## What Changes

- 为站点设置基础 HTML metadata，包括页面 `title` 和 `description`。
- 对首页现有结构进行语义化 HTML 审查，并在需要时调整关键结构元素。
- 新增 `robots.txt`，明确允许 Google 爬虫索引站点内容。
- 保持改动范围聚焦于基础 SEO 与可索引性，不扩展到复杂 SEO 配置或后端搜索能力。
- out-of-scope：不做 sitemap，不做搜索功能，不引入联系表单。

## Capabilities

### New Capabilities
- `site-seo`: 定义站点基础 metadata、语义化 HTML 结构要求和搜索引擎可索引配置。

### Modified Capabilities
- None.

## Impact

- 影响前端 HTML 入口文件、首页结构标签和 `public` 静态资源目录。
- 预计涉及 `my-website/index.html`、React 页面结构以及新增 `my-website/public/robots.txt`。
- 不涉及后端 API、数据库、路由系统或内容管理系统。
- 需要关注 GitHub Pages 的部署路径、metadata 文案可读性，以及现有布局在语义标签调整后的兼容性。
