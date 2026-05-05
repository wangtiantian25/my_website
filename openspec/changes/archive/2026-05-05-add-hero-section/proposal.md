## Why

当前首页仍是脚手架默认内容，无法有效传达你的个人身份与品牌定位。需要新增一个首屏 Hero Section，让访问者进入页面后立刻知道“你是谁、你做什么、下一步可以看什么”。

## What Changes

- 新增全屏高度 Hero Section，在首屏居中展示姓名、职业和一句个人介绍。
- 新增一个主 CTA 按钮，点击后跳转到项目区域（例如 `#projects`）。
- 新增背景视觉层：CSS 渐变底 + Canvas 动态粒子叠加。
- 新增亮色/暗色主题切换，并持久化用户选择。
- 明确 out-of-scope：不做导航栏、不做后端 API。

## Capabilities

### New Capabilities
- `hero-section`: 定义个人品牌站首屏 Hero 的展示、CTA 跳转、背景层和主题切换行为。

### Modified Capabilities
- 无

## Impact

- 影响文件：`my-website/src/App.tsx`、`my-website/src/index.css`、`my-website/src/App.css`，以及可能新增的 Hero/Theme 组件文件。
- 对现有功能影响：首页将由脚手架默认内容切换为个人品牌首屏内容。
- 依赖影响：预计无需新增后端依赖；前端可使用原生 Canvas 实现粒子叠加。
- 风险与注意：需保证亮/暗模式下文本可读性，以及移动端全屏高度表现稳定。
