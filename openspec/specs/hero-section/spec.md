# hero-section Specification

## Purpose
TBD - created by archiving change add-hero-section. Update Purpose after archive.
## Requirements
### Requirement: 首屏全屏身份信息展示
系统 MUST 在首页首屏渲染全屏 Hero 区域，并居中展示姓名、职业和一句个人介绍。

#### Scenario: 桌面端首屏展示
- **GIVEN** 用户在桌面端打开首页
- **WHEN** 页面完成首次渲染
- **THEN** Hero 区域占据首屏可视高度，且核心文案居中显示

#### Scenario: 小屏边界可读性
- **GIVEN** 用户在小屏移动设备打开首页
- **WHEN** 浏览器可视高度受地址栏影响
- **THEN** 文案不应被裁切，且不出现重叠导致不可读

### Requirement: 首屏 CTA 跳转到项目区域
系统 MUST 在 Hero 区域提供一个主 CTA，点击后跳转到项目展示区锚点。

#### Scenario: CTA 正常跳转
- **GIVEN** 页面存在项目展示区锚点
- **WHEN** 用户点击 CTA
- **THEN** 页面跳转到项目展示区

#### Scenario: 锚点缺失异常处理
- **GIVEN** 项目展示区锚点不存在
- **WHEN** 用户点击 CTA
- **THEN** 页面不应报错或崩溃，且保持可继续浏览

### Requirement: 渐变底与动态粒子叠加背景
系统 MUST 渲染“CSS 渐变底 + Canvas 动态粒子叠加”的背景层，并且粒子层 MUST 呈现可见运动。

#### Scenario: 双层背景可见
- **GIVEN** Hero 区域已渲染
- **WHEN** 用户查看首屏
- **THEN** 可以看到渐变底色和粒子叠加层

#### Scenario: 动态粒子可见
- **GIVEN** 粒子背景已加载
- **WHEN** 用户停留在页面一段时间
- **THEN** 粒子位置和连线应持续发生可见变化

### Requirement: 亮暗主题切换与偏好持久化
系统 MUST 提供亮色/暗色切换入口，并 MUST 持久化用户显式选择。

#### Scenario: 手动切换主题
- **GIVEN** 用户处于首页
- **WHEN** 用户触发主题切换
- **THEN** 页面立即切换到对应主题

#### Scenario: 刷新后恢复偏好
- **GIVEN** 用户之前已经手动选择主题
- **WHEN** 用户刷新或再次访问页面
- **THEN** 页面恢复为上次选择的主题

