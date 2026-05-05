## 实现说明

### 本次变更内容
- 在 `index.html` 中补充了站点级 `title` 和 `meta description`
- 将页面根语言从 `en` 调整为 `zh-CN`
- 为首页关键区域补充了更清晰的语义化结构与可识别标签
- 为导航增加了 `aria-label="主导航"`
- 为 Hero、项目区和联系区补充了 `aria-labelledby` 与标题锚点
- 在 `public/` 目录新增 `robots.txt`，明确允许 Googlebot 和通用爬虫抓取

### 涉及文件
- `my-website/index.html`
- `my-website/public/robots.txt`
- `my-website/src/App.tsx`
- `my-website/src/components/SiteNavigation.tsx`
- `my-website/src/components/ProjectSection.tsx`

### 验证情况
- `npm run build` 通过
- `npm run lint` 通过
- 静态检查确认首页包含有效的 `title` 和 `description`
- 静态检查确认页面存在 `header`、`nav`、`main`、`section` 等主要语义区域
- 静态检查确认 `robots.txt` 存在且未使用全局禁止规则
- 范围检查通过：未引入 sitemap、搜索功能或联系表单

### 当前限制
- 当前只完成了基础 SEO 配置，还没有扩展到 Open Graph、Twitter Card、sitemap 或结构化数据。
- 这轮验证以代码和构建结果为主，没有接入外部 SEO 审计工具做联网检测。
