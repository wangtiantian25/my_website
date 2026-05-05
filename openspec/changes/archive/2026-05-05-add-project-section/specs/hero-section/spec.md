## MODIFIED Requirements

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
