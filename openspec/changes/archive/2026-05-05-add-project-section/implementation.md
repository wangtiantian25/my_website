## 实现说明

### 本次变更内容
- 将 Hero 下方的原占位项目区升级为正式的项目展示区 `ProjectSection`
- 通过本地静态项目数据渲染 4 张项目卡片
- 每张卡片包含项目截图、项目名称、项目见解和 GitHub 链接
- 为项目截图提供缺失时的稳定降级展示
- 使用响应式 Grid 组织项目卡片布局
- 为项目卡片增加轻量悬浮微特效，仅在支持 hover 的设备上启用
- Hero CTA 保持跳转到 `#projects`，现在会定位到新的项目展示区
- 项目区和卡片接入现有亮/暗主题变量系统

### 涉及文件
- `my-website/src/App.tsx`
- `my-website/src/index.css`
- `my-website/src/components/ProjectSection.tsx`
- `my-website/src/data/projects.ts`
- `my-website/src/assets/projects/project-dashboard.svg`
- `my-website/src/assets/projects/project-analytics.svg`
- `my-website/src/assets/projects/project-collab.svg`
- `my-website/src/assets/projects/project-system.svg`

### 验证情况
- `npm run build` 通过
- `npm run lint` 通过
- 范围检查通过：未发现项目详情页、项目搜索功能或新路由实现
- 静态结构验证通过：
  - Hero CTA 继续指向 `#projects`
  - 项目区位于 Hero 下方
  - 项目卡片数量为 4
  - 小屏使用 Grid 自适应布局
  - 非 hover 设备不会强制触发卡片悬浮动画

### 当前限制
- 当前项目截图为本地静态示意图，用于建立展示结构和视觉节奏；后续可以替换为真实项目截图。
- 本轮仍以终端环境为主，响应式结论基于代码结构和构建结果，而不是人工浏览器截图验收。
