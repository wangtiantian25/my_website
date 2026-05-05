## 实现说明

### 本次变更内容
- 新增固定顶部导航组件 `SiteNavigation`
- 导航左侧显示品牌名“天杰”，右侧包含“首页 / 项目 / 联系我”
- 首页主首屏锚点统一为 `#home`
- 保留项目区锚点 `#projects`
- 新增联系区锚点 `#contact`
- 页面启用原生平滑滚动 `scroll-behavior: smooth`
- 通过 `scroll-margin-top` 处理固定导航遮挡 section 标题的问题
- 导航栏接入亮/暗主题变量系统
- 导航栏在支持环境下启用背景模糊，在不支持 `backdrop-filter` 的环境下保留半透明底色、边框和阴影作为降级方案

### 涉及文件
- `my-website/src/components/SiteNavigation.tsx`
- `my-website/src/App.tsx`
- `my-website/src/index.css`

### 验证情况
- `npm run build` 通过
- `npm run lint` 通过
- 范围检查通过：未发现搜索、多级菜单、登录、注册、认证相关代码
- 响应式与层级关系已做静态代码检查：
  - 导航使用 `flex` 横向布局、基础间距和小屏断点间距
  - 导航定位为 `fixed top-0 z-30`
  - Hero 内部主题切换按钮为 `z-20`，粒子背景为 `z-0`，正文为 `z-10`
  - section 统一增加 `scroll-margin-top` 避免固定导航遮挡

### 当前限制
- 由于本轮在终端环境执行，没有实际浏览器截图或手工点击录屏，因此小屏“无重叠、无裁切”的验证主要基于代码结构与构建结果，而不是可视化人工验收。
- 如果下一步需要更严格确认，建议在浏览器中做一次桌面端和移动端实际预览。
