---
title: 迁移风险评估与回滚（PR-0）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 迁移风险评估与回滚（PR-0）

| 风险 | 影响 | 缓解/回滚 |
|---|---|---|
| Token 生成/校验脚本路径未同步 | 构建/Token 门禁失败 | 同步更新 `generate-design-tokens.mjs`、`check-design-tokens.mjs`、`check-contrast.mjs`，执行 `tokens:generate`、`tokens:check`、`check:design-tokens` |
| `semantic/brands.ts` 相对类型引用断裂 | type-check 失败 | 改为 `../../theme.ts`，用 `tsc -b` 验证 |
| `index.css` 导入顺序变化 | Light/Dark/品牌主题样式异常 | 保持导入顺序（generated tokens 先于 utilities）；执行 contrast + build + 主题 smoke |
| Foundation Release 共享路径漏项 | Ops 无法消费新路径或缺少 Token | 更新 `build-release-manifest.mjs` / `frontend-ownership.mjs` 并运行 `test:foundation-release`；发布新 Release 后再同步 Ops |
| 测试夹具仍引用旧路径 | 发布脚本测试失败/误通过 | 同步更新 `tests/scripts/foundation-release/*.test.mjs` 夹具 |
| 结构契约仍允许旧目录 | 长期形成双路径 | `check-structure-contract.mjs` 白名单移除 `design-system`；新增治理门禁检查旧路径 |
| Ops 业务或 overlay 路径断链 | Ops 构建/路由失败 | 先发布 Base 新版本，再通过官方 `fetch:base-release` + `rebuild:from-base` 同步，保留 Ops 业务/overlay 文件 |
| 历史 docs 误改 | 历史证据失真 | 只更新活跃路径说明，历史 evidence 中原始路径保持只读引用；新增迁移报告记录 |

回滚：Base PR-1 为纯目录/路径映射提交，可整体 revert；Token 文件内容未改语义，回滚后旧 `src/design-system` 恢复即可；Ops 对应 PR 同样可按提交 revert 并恢复 lock/version。
