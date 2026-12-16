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

## 发布后收口（2026-12-16）

- 发布 PR #573 合并为 `58caed654bd2c04b24809152a88f8cb75c333b96`；该 commit 的 `Release Gate Summary`（run `49697749252`）成功，Full Smoke / CI / Quality / Security 与 `SonarCloud Gate` 全绿。
- annotated tag `pantheon-base-v0.25.0`（tag object `e7808573c060db25377c7009809ce414b4017456`）已推送并指向 `58caed65`。
- `Foundation Release Cut`（run `49700218667`）成功发布 GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.25.0`，含 `Release Notes` / `Upgrade Notes` / `Consumer Impact` 正文与 4 个校验资产：
  - `foundation-release-pantheon-base-v0.25.0.tgz`：SHA-256 `6b25c7b577845d0cf43aa6f43201ea2219f2870dc2689718f2cf9c0e9de7fefc`
  - `foundation-release-pantheon-base-v0.25.0.tgz.sha256`
  - `repo.tar`：SHA-256 `9f868bac2eaa0793e7c363d89ce5dc6f5d15c4a1a2cdb6ac8e8a29fa389a5efd`
  - `repo.tar.sha256`
- SonarCloud main 分析 revision `58caed654bd2c04b24809152a88f8cb75c333b96`（analysis `5ddabac5-8c72-45f8-81b8-d0fb1ec758d8`）：Quality Gate `OK`，未解决问题 `0`。
- `pantheon-ops` 已通过 PR #271 消费官方 v0.25.0：锁定 `58caed65`、重建 5186 文件、`VERSION=0.25.0`、共享漂移 `955 / 945 identical / 10 allowlisted drift / 36 migrations verified`、overlay 54 路径、overlay 测试 61/61、inheritance contract、前端 type-check/lint/build、完整 CGO race 与 76 文件 532 单测全部通过；`opsinit` / `docs/design-system/` 未提交工作经暂存备份后恢复原位且未纳入消费提交。PR #271 合并后提交钩子曾重排 3 个共享 CSS/Token 文件，后续 PR #272 恢复官方快照逐字节内容并复验 live shared drift `955/945/10`。
- README / docs README / STATUS 已更新为“v0.25.0 已发布并由 pantheon-ops 消费”。

## 剩余 gap

- Phase 6（Figma/Pencil）保持 DEFERRED；Phase 7 Ops 页面整改在正式消费 v0.25.0 后开始。
- 既有独立差异：`check-method-consumption` 的 `sourceCommit` pin 与 sibling `pantheon-harness` HEAD 不一致，本轮不修改 receipt/pin；`.harness/evidence/2026-12-14-base-graphstage/review.md` 缺少 Machine Readable JSON block 的既有 `check:harness-review` finding 未在本次范围修改。
