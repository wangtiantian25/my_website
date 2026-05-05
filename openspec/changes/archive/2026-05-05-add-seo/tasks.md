## 1. Phase 1 - 基础 metadata 配置

- [x] 1.1 为站点设置清晰的 HTML `title`
- [x] 1.2 为站点设置有效的 HTML `description`
- [x] 1.3 检查 metadata 文案不为空且不是默认占位文本
- [x] 1.4 确认 metadata 配置方式与当前 Vite 静态入口兼容
- [x] 1.5 Phase 1 完成后等待确认

## 2. Phase 2 - 语义化 HTML 审查与调整

- [x] 2.1 审查首页现有结构的语义标签使用情况
- [x] 2.2 为页面补齐或调整关键语义区域，如页头、主内容区和内容分节
- [x] 2.3 确认语义化调整不破坏现有页面布局和主要内容结构
- [x] 2.4 复核标题层级与内容组织是否更利于爬虫理解
- [x] 2.5 Phase 2 完成后等待确认

## 3. Phase 3 - robots.txt 与索引允许

- [x] 3.1 在 `public/` 目录新增 `robots.txt`
- [x] 3.2 配置 `robots.txt` 明确允许 Googlebot 抓取
- [x] 3.3 检查规则中不存在误阻止整站索引的全局禁止项
- [x] 3.4 确认 `robots.txt` 方案与 GitHub Pages 部署路径兼容
- [x] 3.5 Phase 3 完成后等待确认

## 4. Phase 4 - 回归验证与范围检查

- [x] 4.1 验证首页 metadata、语义结构和 `robots.txt` 都已落地
- [x] 4.2 运行构建和静态检查，确认 SEO 调整未破坏现有站点
- [x] 4.3 范围检查：未引入 sitemap、搜索功能或联系表单
- [x] 4.4 产出实现说明，准备进入 `/opsx:apply`
