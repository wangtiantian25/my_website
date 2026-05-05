## 实现说明

### 本次变更内容
- 新增了独立的 `AboutSection` 组件，并将其插入项目区与联系区之间
- 新增了 About 区域的人像资源、3 段个人简介文案和品牌标签数据
- 实现了桌面端左图右文、移动端单列堆叠的响应式布局
- 为照片加载失败和简介内容为空准备了稳定降级展示
- 为 About Section 接入了现有亮/暗主题变量体系

### 涉及文件
- `my-website/src/App.tsx`
- `my-website/src/index.css`
- `my-website/src/components/AboutSection.tsx`
- `my-website/src/data/about.ts`
- `my-website/src/assets/about/about-portrait.svg`

### 验证情况
- `npm run build` 通过
- `npm run lint` 通过
- 静态结构验证通过：About Section 位于项目区之后、联系区之前
- 代码验证通过：个人简介为 3 段独立文本，品牌标签为“赋范空间”
- 稳定性验证通过：图片加载失败和简介为空时都有降级表现
- 范围检查通过：未引入联系表单或提交流程

### 当前限制
- 当前使用的是风格化肖像插画资源，用来承载 About 区的视觉和布局；后续可以替换成你的真实照片。
- 本轮验证仍以代码和构建结果为主，没有做浏览器截图式的人工视觉验收。
