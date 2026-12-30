## 变更摘要

- 改动层级：system/config 与平台依赖
- 改动模块：system/i18n、前端语言资源、OTLP trace 和 minimatch
- 目标问题：英文回退掩盖缺失、治理栏零值留白、GitHub Dependabot 63–67
- 预期影响：三种语言各补齐 280 个键，统一概览与缺失明细，准备 Foundation v0.26.11。合并且 Release Gate 通过后发行。

## Harness 链路

- Task ID：2026-12-30-base-i18n-snapshot
- Task Manifest：.harness/tasks/2026-12-30-base-i18n-snapshot/manifest.json
- Evidence：.harness/evidence/2026-12-30-base-i18n-snapshot/commands.json
- Verification evidence：.harness/evidence/2026-12-30-base-i18n-snapshot/summary.md
- Review Artifact：.harness/evidence/2026-12-30-base-i18n-snapshot/review.md
- OpenSpec change：none
- Trivial change：no
- Quality Profile：i18n
- Ratchet Decision：sensor-added
- GitHub Signal：repo-quality-gate

## Harness adoption markers

- task id: 2026-12-30-base-i18n-snapshot
- task manifest: .harness/tasks/2026-12-30-base-i18n-snapshot/manifest.json
- evidence: .harness/evidence/2026-12-30-base-i18n-snapshot/commands.json
- boundaries: system/config i18n and platform dependencies
- backend response contract: missing detail now includes ineffective values
- backend DTO contract: unchanged
- permission contract: system:i18n:list unchanged
- audit coverage: write path unchanged
- visual evidence: .harness/evidence/2026-12-30-base-i18n-snapshot/i18n-coverage.png
- inheritance contract: regenerate snapshot after locale overlay
- base drift: consumer rebuild after publication
- Base/ops inheritance: pantheon-base-v0.26.11

## 边界说明

- [x] 本次改动涉及跨层，已说明边界与依赖

平台层升级依赖，system/config 维护语言覆盖。无 DDL、菜单、权限或业务层变动。

## 验证记录

- [x] 前端构建、354 单测及 18 路由烟测通过，国际化专项 5 项通过
- [x] 后端测试：go test -race -count=1 ./modules/system/i18n/... 通过
- [ ] GitHub required checks 通过
- [ ] Release Gate / Full Smoke

本机业务验证在升级依赖之前完成，最终依赖组合由 CI 复验。

## 审核留痕

- Copilot review：unavailable（未请求）
- CodeQL 结果：提交前无开放告警，等待新扫描
- GitHub checks 结果：待 CI
- Auto-merge：not-enabled
- Duplication Gate 结果：待 CI
- 是否高风险改动：yes（系统域与依赖）
- Residual risk / follow-up：独立审查只覆盖国际化变动，Ops 在正式发行后升级。维护者批准临时 OSV 例外，仅限 backend/go.mod 唯一命中 go.opentelemetry.io/otel/exporters/otlp/otlptrace 1.48.0、GHSA-fjhj-hvgg-j937，且公告仍标记 < 1.3.0、无调用分析。保留原报告并用原生配置复扫，2027-01-13 UTC 零点失效。下次升级复核上游数据并移除。

## 检查清单

- [x] 已明确本次改动归属 system/config
- [x] 前端新增展示文案已使用 i18n
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
