# 2026-12-15-base-v0242-release — 实施总结

## 发布范围

将 `main`（基线 `f19c6e92`，含 #563/#564/#556/#557/#558/#567/#568）上已完成的维护性与 UI 精修改动发布为 `pantheon-base-v0.24.2`（`release/0.24` patch），并由 `pantheon-ops` 通过官方 Foundation release 资产消费：

- SonarCloud `main` 7 个 `CODE_SMELL` 清零（无 suppression）与 Release Gate 零 issue 收紧、Dependabot SonarCloud secrets / `SONAR_HOST_URL` fallback。
- 前端/根依赖组与 GitHub Actions 更新（#556/#557/#558）。
- 共享 UI 精修（#567 `f81865f1`、#568 `f19c6e92`）：侧栏/登录品牌色 6%/4% tint、列表内联视图设置并按 toolbar 门控、搜索宽度 280/300（≤1200 为 240）、移动端仪表盘 KPI 2×2 与列表次要操作单行、仪表盘 attention 色中性/语义化；26 张明暗与多视口渲染证据见 `.harness/evidence/2026-12-15-base-ui-polish/`。
- README / STATUS / 文档索引 / 质量策略同步。
- 无 API、迁移、权限、菜单、审计或 i18n 契约变化；包含共享视觉/样式精修（本发布材料 PR 仅更新版本、release notes、文档与证据，UI 精修代码已在 #567/#568 合并）。

## 本次修改

- `VERSION`：`0.24.1` → `0.24.2`。
- `CHANGELOG.md`：新增 `[pantheon-base-v0.24.2] — 2026-12-15` 条目。
- `docs/release-notes/RELEASE_NOTES_v0.24.2.md`：新增 v0.24.2 发布说明。
- `docs/release-notes/README.md` / `README.en.md`：索引新增 v0.24.2 行。
- `README.md` / `README.en.md` / `docs/README.md` / `docs/README.en.md`：同步为 `VERSION` 读取 `0.24.2`、v0.24.2 发布材料已准备（待 Foundation Release Cut）；最新已发布正式发行仍为 `pantheon-base-v0.24.1`。
- `.harness/STATUS.md`：顶部增加 v0.24.2 发布条目。
- `.harness/evidence/2026-12-15-base-v0242-release/notes/{release-notes.md,upgrade-notes.md,consumer-impact.md}`：供 Foundation Release Cut workflow 使用的三段发布说明。
- 新增本任务 task packet、manifest、evidence 文件。

## 本地验证

- `npm run test:foundation-release`：126 pass / 3 skipped（Windows leaf-symlink capability）/ 0 fail。
- `npm run check:docs-frontmatter`、`npm run check:harness-inventory`、`npm run check:harness-docs`、`npm run check:task-packet`、`npm run check:harness-encoding` 均通过。
- `git diff --check` 无空白问题。

## 远程发布与 Ops 消费

- 发布流程：本 PR 合并 → 目标 commit `Release Gate Summary` 成功 → 创建 annotated tag `pantheon-base-v0.24.2` → 触发 Foundation Release Cut workflow（`dry_run=false`）→ 核对 4 个校验资产、tag commit、GitHub Release body 与 SonarCloud main `Quality Gate OK` / unresolved issue = 0。
- Foundation Release Cut 输入固定为：`release_version=pantheon-base-v0.24.2`、`release_line=release/0.24`、`notes_dir=.harness/evidence/2026-12-15-base-v0242-release/notes`、`base_commit=<合并后的 main 完整 SHA>`、`dry_run=false`。
- 四个官方资产：`foundation-release-pantheon-base-v0.24.2.tgz`、`foundation-release-pantheon-base-v0.24.2.tgz.sha256`、`repo.tar`、`repo.tar.sha256`。
- Ops 消费：`pantheon-ops` 通过 `fetch:base-release -- --release pantheon-base-v0.24.2` 锁定官方资产，重建 overlay，刷新前端 lockfile，更新 `foundation-release.lock.json`、`VERSION` 与 `docs/PROJECT_INHERITANCE.md` 锚点，并通过 shared drift / overlay / 前端检查及共享 shell/list/dashboard 渲染抽查；`opsinit` 未提交工作保持原位且不纳入提交。
- 发布后由后续文档收口 PR 将 README/STATUS 中的“发布材料已准备”更新为“已发布/已消费”。远程结果在交付说明与本 summary 的后续收口中记录。

## 发布后收口（2026-12-15）

- 发布 PR #569 合并为 `3f78ec03770c509b76cfa354f3ae115dd71e7d98`；该 commit 上 `Release Gate Summary`（run `49496826070`）成功，`SonarCloud Gate` 通过。
- annotated tag `pantheon-base-v0.24.2`（tag object `e73d86f2222e3cd3a8db72073a57f6e50fba2ba9`）已推送并指向 `3f78ec03`。
- `Foundation Release Cut`（run `49499318049`）成功发布 GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.24.2`，含 `Release Notes` / `Upgrade Notes` / `Consumer Impact` 正文与 4 个校验资产：
  - `foundation-release-pantheon-base-v0.24.2.tgz`：SHA-256 `8c2f402173d317f13a356b3b2eb710b1e52c285fa6dec12ea0d553faece8cfbe`
  - `foundation-release-pantheon-base-v0.24.2.tgz.sha256`
  - `repo.tar`：SHA-256 `87bf1dffb28c3c1a32b19c023444696ed4f18a9a4d97b0276c2f7e8059d69b82`
  - `repo.tar.sha256`
- SonarCloud main 分析 revision `3f78ec03`（analysis `722ab51c-2ab4-407c-a09b-4615ee0b0164`）：Quality Gate `OK`，未解决问题 `0`。
- `pantheon-ops` 已通过 PR #270 消费官方 v0.24.2：锁定 `3f78ec03`、重建 5181 文件、刷新根/前端 lock、`VERSION=0.24.2`、共享漂移 `909 / 899 identical / 10 allowlisted drift / 36 migrations verified`、overlay 54 路径、overlay 测试 61/61、inheritance contract、前端 type-check/lint/build 与 76 文件 532 单测通过；`opsinit` 未提交工作保留且未纳入提交。
- README / docs README / STATUS 已更新为“v0.24.2 已发布并由 pantheon-ops 消费”。

## 剩余 gap

- Base v0.24.2 release manifest `sharedPaths.frontend` 未声明 `frontend/src/assets`；Ops 消费时已从同一官方 v0.24.2 重建树逐字节同步 `frontend/src/assets/list-page.css` 并在 Ops 证据中记录。建议后续 Base patch 将该目录纳入共享归属契约。
- 既有独立差异：`check-method-consumption` 的 `sourceCommit` pin 与 sibling `pantheon-harness` HEAD 不一致，本轮未修改 receipt/pin；`.harness/evidence/2026-12-14-base-graphstage/review.md` 缺少 Machine Readable JSON block 的既有 `check:harness-review` finding 未在本次范围修改。
