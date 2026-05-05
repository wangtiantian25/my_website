## Context

当前个人品牌站已经具备首页结构、主题切换、项目展示等能力，但对搜索引擎和外部爬虫来说，页面的基础可理解性还不够完整。站点目前需要补齐最基本的 SEO 基础设施，包括页面级 metadata、语义化 HTML 结构检查，以及允许搜索引擎索引的 `robots.txt`，从而提升搜索展示、页面摘要识别和站点可发现性。

## Goals / Non-Goals

**Goals:**
- 为站点设置基础 HTML metadata，包括 `title` 和 `description`。
- 审查并优化首页关键结构的语义化 HTML 标签使用。
- 新增 `robots.txt`，明确允许 Google 爬虫索引站点内容。
- 保持实现与当前 Vite + GitHub Pages 静态部署方式兼容。

**Non-Goals:**
- 不做 sitemap。
- 不做搜索功能。
- 不引入服务端渲染、动态 metadata 注入或 SEO 平台集成。
- 不新增联系表单。

## Decisions

1. 基础 metadata 直接放在 `index.html`
- 决策：将 `title` 和 `meta[name="description"]` 放在 `my-website/index.html` 中维护。
- 原因：当前站点是单页静态站，基础 metadata 放在 HTML 入口最简单稳定，也最容易被搜索引擎读取。
- 备选：在 React 组件中动态注入 metadata。缺点是增加实现复杂度，而且对当前单页静态站没有明显收益。

2. 语义化 HTML 优先复用现有 section，并补齐 landmark 结构
- 决策：重点审查 `header`、`main`、`section`、标题层级和可被爬虫理解的结构，而不是重做视觉布局。
- 原因：用户要的是“语义化 HTML 的审查”，核心是让结构更清楚，而不是做一轮全面 UI 重构。
- 备选：仅添加 metadata，不调整结构。缺点是搜索引擎对页面内容层次的理解仍然偏弱。

3. `robots.txt` 放在 `public/` 目录，由 Vite 原样输出
- 决策：在 `my-website/public/robots.txt` 中新增规则，允许 Googlebot 和通用爬虫抓取。
- 原因：Vite 会原样复制 `public` 中的静态资源，这种方式最适合 GitHub Pages。
- 备选：部署后手动上传。缺点是不可版本化，也容易遗漏。

4. 基础 SEO 文案围绕个人品牌站定位编写
- 决策：`title` 和 `description` 使用简洁的个人品牌介绍语气，突出个人身份、作品展示和品牌站定位。
- 原因：比通用占位文案更利于搜索结果摘要和社交身份识别。
- 备选：使用纯技术栈描述。缺点是可读性和品牌表达较弱。

## Risks / Trade-offs

- [风险] metadata 文案过于笼统，搜索摘要辨识度不高。 -> 缓解：采用清晰的个人品牌表达，避免空泛占位语句。
- [风险] 语义化调整如果改动过大，可能影响现有样式。 -> 缓解：优先保持 class 与布局不变，只在结构标签层面做必要调整。
- [风险] `robots.txt` 规则写错会影响索引。 -> 缓解：使用最小可用规则，只做明确允许抓取，不写复杂限制。
- [风险] GitHub Pages 的 base path 与资源路径可能让 SEO 文件定位混淆。 -> 缓解：仅使用根路径可直接访问的 `robots.txt`，不依赖运行时注入。
