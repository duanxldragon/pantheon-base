# 2026-12-16-base-v0250-release — 实施总结

## 发布范围

将 `main`（基线 `835dfeb4`，含 PR #571 Design System 1.0 Foundation 与 PR #572 门禁修复）上已完成的 Design System 1.0 Phase 0-5 基础能力与质量门禁收口发布为 `pantheon-base-v0.25.0`（`release/0.25` minor），并由 `pantheon-ops` 通过官方 Foundation release 资产消费。

- Design System 1.0 Phase 0-5：三层 Primitive/Semantic/Component Token 体系与生成器/校验、Page Pattern 与布局原语、统一组件/反馈/表单/表格 formatter 原语、ChartBox/CodeDiffViewer 状态恢复、GraphStage/ArgoCD 边界与各项决策记录；Phase 6（Figma/Pencil）按 `TASK_PLAN_REVISION.md` 保持 DEFERRED。
- PR #571 已通过全部门禁合并（`e6990a2e`）；合并后发现 main SonarCloud 29 个未闭环 `CODE_SMELL` 与 2 个 Full Smoke TreeSelect 视觉契约失败，由 PR #572（`835dfeb4`）全部修复：重构复杂组件/嵌套三元、语义化 `<output>`/`<dialog>`/`<hr>`、移除重复生成 `:root`，并让 Foundation release manifest 纳入 `frontend/src/design-system`、`frontend/src/assets` 与设计 Token/对比度脚本。
- main `835dfeb4` 的 SonarCloud `main` Quality Gate 为 `OK` 且 unresolved issues = 0；Release Gate 候选的 Full Smoke 结果待本轮 main CI 完成。
- 本发布材料 PR 仅更新版本、release notes、文档索引/README/STATUS、task packet 与证据；不修改 Base 产品源码、测试、依赖 lock 或工作流。

## 本次修改

- `VERSION`：`0.24.2` → `0.25.0`。
- `CHANGELOG.md`：新增 `[pantheon-base-v0.25.0] — 2026-12-16` 条目。
- `docs/release-notes/RELEASE_NOTES_v0.25.0.md`：新增 v0.25.0 发布说明。
- `docs/release-notes/README.md` / `README.en.md`：索引新增 v0.25.0 行。
- `README.md` / `README.en.md` / `docs/README.md` / `docs/README.en.md`：同步为 `VERSION` 读取 `0.25.0`、v0.25.0 发布材料已准备（待 Foundation Release Cut）；最新已发布正式发行仍为 `pantheon-base-v0.24.2`。
- `.harness/STATUS.md`：顶部新增 v0.25.0 发布条目。
- `.harness/evidence/2026-12-16-base-v0250-release/notes/{release-notes.md,upgrade-notes.md,consumer-impact.md}`：供 Foundation Release Cut workflow 使用的三段发布说明。
- 新增 task packet、manifest、evidence 文件；`.harness/TASK_INDEX.md` 已重新生成。

## 本地验证

- `npm run check:docs-frontmatter`：539 docs checked，PASS。
- `npm run check:harness-inventory` / `npm run check:harness-docs` / `npm run check:harness-encoding`：0 findings，PASS。
- `npm run check:task-packet`：`2026-12-16-base-v0250-release` PASS；`check-evidence` 0 error / 0 warning；`check-review --strict` 0 error。
- `npm run test:foundation-release`：126 pass / 3 skipped（Windows leaf-symlink capability）/ 0 fail。
- `validateReleaseBodySections`：release notes / upgrade notes / consumer impact 非空且非占位，PASS。
- `git diff --check` 无空白问题。
- 既有独立差异：`npm run check:harness-review` 全量检查仍因 `.harness/evidence/2026-12-14-base-graphstage/review.md` 缺少 Machine Readable JSON block 失败（本任务 review strict 通过，未越界修改）；`check-method-consumption` 因 sibling `pantheon-harness` HEAD 与 receipt `sourceCommit` pin 不一致失败，未自动刷新。

## 远程发布与 Ops 消费

- 发布流程：本 PR 合并 → 目标 commit `Release Gate Summary` 成功 → 创建 annotated tag `pantheon-base-v0.25.0` → 触发 Foundation Release Cut workflow（`dry_run=false`）→ 核对 4 个校验资产、tag commit、GitHub Release body 与 SonarCloud main `Quality Gate OK` / unresolved issue = 0。
- Foundation Release Cut 输入固定为：`release_version=pantheon-base-v0.25.0`、`release_line=release/0.25`、`notes_dir=.harness/evidence/2026-12-16-base-v0250-release/notes`、`base_commit=<合并后的 main 完整 SHA>`、`dry_run=false`。
- 四个官方资产：`foundation-release-pantheon-base-v0.25.0.tgz`、`foundation-release-pantheon-base-v0.25.0.tgz.sha256`、`repo.tar`、`repo.tar.sha256`。
- Ops 消费：`pantheon-ops` 通过 `fetch:base-release -- --release pantheon-base-v0.25.0` 锁定官方资产，重建 overlay，更新 `foundation-release.lock.json`、`VERSION` 与继承锚点，并通过 shared drift / overlay / 继承 / 前端检查及共享页面渲染抽查；`opsinit` 未提交工作保持原位且不纳入提交。
- 发布后由后续文档收口 PR 将 README/STATUS 中的“发布材料已准备”更新为“已发布/已消费”，并记录远程结果、资产校验值与 Ops 消费证据。

## 剩余 gap

- Foundation Release Cut 发布与 pantheon-ops 消费待本 PR 合并及远程门禁通过后执行。
- 维护者最终验收（Human Gate）待确认。
- Phase 6（Figma/Pencil）保持 DEFERRED；Phase 7 Ops 页面整改在正式消费 v0.25.0 后开始。
- 既有独立差异：`check-method-consumption` 的 `sourceCommit` pin 与 sibling `pantheon-harness` HEAD 不一致，本轮不修改 receipt/pin。
