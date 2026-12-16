---
title: UI 回归测试与验收治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# UI 回归测试与验收治理

- **静态门禁**：`tokens:check`、`check:design-tokens`（strict ratchet）、`check:frontend-architecture`、`check:ui-contract`、`check:contrast`、`check:ui-tokens`、`check:shell-visual-contract`、`check:ui-quality-gate`、`check:structure`。
- **组件/单元**：Vitest 定向设计体系单测与相关业务模块单测；Base/Ops 变更后运行对应范围并保留命令结果。
- **运行态**：Base Full Smoke 与 Ops Smoke Sanity 必须通过；关键页面需覆盖 Loading/Empty/Normal/Error/Forbidden/Partial Failure/Long Text，以及真实或结构等价测试数据。
- **主题/视口**：Light/Dark × 桌面/窄屏（至少 1440/1280/768/390，可按任务书扩展 1920/1024）；不得只验证空状态。
- **视觉证据**：保留治理前后截图/清单与缺陷记录；已有基线证据：Base `docs/design-system/evidence/phase1,phase2`、Ops `docs/design-system/evidence/baseline` 与 Phase 7 48-shot 证据。
- **技术约束**：不得关闭 CI/安全/视觉门禁解决失败；预期差异需记录原因，不能直接更新基线掩盖问题。
