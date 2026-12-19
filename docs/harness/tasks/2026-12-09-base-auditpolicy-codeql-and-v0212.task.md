---
title: Eliminate platform auditpolicy/logging CodeQL log-injection taint and prepare v0.21.2 release
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
---

# Task Packet: 2026-12-09-base-auditpolicy-codeql-and-v0212

## Goal

按 `Base-first` 原则在 `pantheon-base` 平台层从代码根因切断 `MetadataAwareLogger` -> `auditpolicy.Match` / `logging.SanitizeLogValue` 的 CodeQL `go/log-injection` 静态污点链路（避免下游 `pantheon-ops` 继承未决 CodeQL 告警 `#65`），并将产品 `VERSION` 与发布说明同步至 `0.21.2` 以发行 `pantheon-base-v0.21.2`。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: auth-security
- Portable Failure Class: security-regression
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - maintainability
  - architecture-fitness
  - runtime-quality

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- **`backend/pkg/auditpolicy/policy.go` & `policy_test.go`（`platform`）**：将 `registry.routes` 由 `map[Route]struct{}` 改为 `map[Route]Route`，使 `Match(c)` 在命中时返回启动期静态注册的 `Route` 值（完全切断与 `c.Request.Method` 的数据流），未命中时返回零值 `Route{}, false`，并补充回归测试断言。
- **`backend/pkg/logging/logger.go`（`platform`）**：`SanitizeLogValue` 先执行 `strings.ReplaceAll` 将 `\n` 与 `\r` 替换为空格（直接命中 CodeQL Go `go/log-injection` 标准换行净化屏障），再通过 `strings.Map` 清理 `\u2028`、`\u2029` 与其余控制字符，保持原有输出语义 100% 不变。
- **版本与发布说明**：更新 `VERSION` 为 `0.21.2`，新增 `docs/release-notes/RELEASE_NOTES_v0.21.2.md` 并同步 `docs/release-notes/README.md` 与 `README.en.md`。

### Out

- 前端 UI / 系统域业务模型变更（前端 `0` diff）。
- 在 `pantheon-base-v0.21.2` 正式发行前手抄共享文件至 `pantheon-ops`。

## Expected Files

### Create

- `docs/release-notes/RELEASE_NOTES_v0.21.2.md`
- `docs/harness/tasks/2026-12-09-base-auditpolicy-codeql-and-v0212.task.md`
- `.harness/tasks/2026-12-09-base-auditpolicy-codeql-and-v0212/manifest.json`
- `.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/summary.md`
- `.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/commands.json`
- `.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/review.md`
- `.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/pr-body.md`

### Modify

- `VERSION`
- `docs/release-notes/README.md`
- `docs/release-notes/README.en.md`
- `backend/pkg/auditpolicy/policy.go`
- `backend/pkg/auditpolicy/policy_test.go`
- `backend/pkg/logging/logger.go`
- `.harness/STATUS.md`
- `.harness/TASK_INDEX.md`

### Do Not Touch

- `frontend/src/modules/auth/login/*`
- 已冻结历史 `RELEASE_NOTES_v*.md` 文件

## Implementation Notes

- 双重切断 `go/log-injection` 静态污点（源头 `auditpolicy.Match` 返回静态注册 `Route` 值 + 净化器 `logging.SanitizeLogValue` 显式调用 `strings.ReplaceAll` 消除 `\r`/`\n`），同时不引入任何 SonarCloud 代码异味。

## Verification Plan

### Backend

- `cd backend && go test -v -count=1 ./pkg/auditpolicy/... ./pkg/logging/... ./internal/middleware/...`
- `cd backend && golangci-lint run --timeout=5m --new-from-rev=main ./pkg/auditpolicy/... ./pkg/logging/... ./internal/middleware/...`

### Frontend

- 前端代码零改动。

### Browser / Smoke

- 纯后端平台日志净化与路由注册查找优化，无前端/UI 变更。

### Runtime Evidence

- 记录 `auditpolicy`、`logging` 与 `middleware` 单测执行日志及下游 `check:downstream-ops-compat` 兼容性检查结果。

## Linkage

- Task ID: 2026-12-09-base-auditpolicy-codeql-and-v0212
- Task Manifest: .harness/tasks/2026-12-09-base-auditpolicy-codeql-and-v0212/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/
- Review File: .harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/review.md

## Evidence Required

- Go 单测、`golangci-lint`、Harness 严格门禁输出及独立 L2 评审记录。

## Human Gates

- 维护者确认 `pantheon-base-v0.21.2` 发行及下游 `pantheon-ops` 同步消费结果。

## Sync expectation

- 本 PR 合入 `pantheon-base/main` 后立即发行 `pantheon-base-v0.21.2`，并由 `pantheon-ops` 通过 `fetch:base-release` + `rebuild:from-base` 正式消费。

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `yes`
- Consumer sync status: `ready-for-v0.21.2-release`
- Downstream validation command: `npm run fetch:base-release -- --release pantheon-base-v0.21.2 && npm run rebuild:from-base && npm run check:business-overlay && npm run check:shared-drift`
- Release/lock stop point: Cut `pantheon-base-v0.21.2` immediately after `pantheon-base` `main` checks pass.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
