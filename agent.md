# agent.md - OpenSpec 工作流规则

## 核心纪律
1. 先读后做：执行任何 OpenSpec 命令前，先读取：
- openspec/config.yaml（项目约束）
- openspec/specs/ 目录下相关域的规范（当前系统行为）
- openspec/changes/ 当前活跃变更（如果存在）
2. 不要猜测需求：如果 spec 中没有明确定义某行为，先问我，不要自行补充。
3. out-of-scope 是红线：proposal.md 中标注为 out-of-scope 的功能，严禁实现。

## Apply 阶段规则
1. 每完成一个 tasks.md 中的 Phase，必须停下来。
2. 总结当前阶段代码变更（改了哪些文件、为什么这么改）。
3. 等我 review 并确认后，再继续下一 Phase。
4. 严禁一次性实现所有任务。

## 编码与防乱码（强制）
1. 所有 `.md/.ts/.tsx/.css/.json/.yaml` 文件统一使用 UTF-8 编码。
2. 在 PowerShell 中写文件时，禁止使用不带编码参数的 `Set-Content`。
3. 写文件优先使用：
- `Out-File -Encoding utf8`
- 或 `Set-Content -Encoding utf8`
4. 如果做了字符串替换后再写回文件，仍必须显式指定 UTF-8 编码。
5. 每次写入中文内容后，必须立即 `Get-Content -Raw` 抽检，确认无乱码再继续。

## 代码标准
- 所有组件使用 TypeScript + 函数式组件
- 样式全部使用 Tailwind CSS，禁止内联 style
- 支持暗色模式（`dark:` 前缀）
- 所有图片使用 lazy loading
- 组件文件名使用 PascalCase
