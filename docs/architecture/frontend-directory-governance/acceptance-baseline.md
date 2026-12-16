---
title: 迁移前验收基线（PR-0）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 迁移前验收基线（PR-0）

## 仓库基线

- `pantheon-base`：`main @ cc1b1540`（v0.25.0 / Design System 1.0 foundation），工作区干净；分支 `feat/frontend-directory-governance` 仅含治理改动。
- `pantheon-ops`：`main @ e4ad51e1`（v0.25.0 consumer + WIP integration + SonarCloud zero），工作区干净。

## Base 基线检查（迁移前）

| 检查 | 结果 |
|---|---|
| `cd frontend && npm run tokens:check` | PASS — tokens.generated.css 与 TS Token 源同步 |
| `cd frontend && npm run check:design-tokens` | PASS（report mode）— integrity 无 hard error；存在历史 advisory（legacy token references 133 unique / 1572 uses；hardcoded CSS 2 files；module hardcoded 1 file；non-standard spacing 10） |
| `cd frontend && npm run check:contrast` | PASS — 4 themes × light/dark AA hard checks；status success/warning 为 advisory |
| `cd frontend && npm run check:ui-contract` | PASS — 336 files / 0 findings |
| `npm run check:ui-tokens` | PASS (exit 0, advisory only) |
| `npm run check:docs-frontmatter` | PASS（Base docs 542） |
| 既有 Phase 8 验收 | type-check/lint/build、7 files / 38 design-system unit tests、UI quality gate 0、structure 0 已在 v0.25.0 基线通过 |

## Ops 基线检查（复用既有证据）

| 检查 | 结果 |
|---|---|
| `foundation-release.lock.json` | `pantheon-base-v0.25.0` / `58caed654bd2c04b24809152a88f8cb75c333b96` |
| `npm run check:shared-drift` | PASS — 955 shared / 945 identical / 10 allowlisted |
| `npm run check:business-overlay` / `test:business-overlay` | PASS — 54 paths / 61 tests |
| `npm run check:inheritance-contract` | PASS — 0 findings / 0 warnings |
| Ops 前端 | type-check/lint/build、78 files / 538 unit tests、SonarCloud unresolved issues 0 |
| Ops 视觉证据 | Phase 7 48-shot live screenshots（6 pages × light/dark × 1440/1280/768/390；0 overflow / 0 console errors）；Phase 8 接受 |

## 迁移范围确认

- 本次迁移只做目录职责收敛：`design-system/{tokens,utilities.css,index.ts}` → `core/theme/`；不修改 Token 值、主题运行时、公共组件、业务页面、API/权限/路由。
- 迁移后 Ops 需先消费新 Foundation Release 再同步。
