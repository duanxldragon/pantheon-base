# 2026-12-15-base-sonar-zero-dependabot-docs — 实施总结

## 目标与范围

平台层质量收口：清零 `pantheon-base` `main` 分支 SonarCloud 未解决 issue（7 个 CODE_SMELL），将 Release Gate 的 SonarCloud 检查收紧为 `BUG` / `VULNERABILITY` / `CODE_SMELL` 均须为 0，配置 Dependabot 的 SonarCloud 凭证并处理开放 Dependabot PR（#556 / #557 / #558），同时将 README、STATUS、文档索引与质量策略同步到当前真实项目状态。不涉及后端业务逻辑、API、迁移、权限、菜单、审计、i18n 或 GraphStage 公开 API 变更。

## 修复内容（无 suppression）

- `frontend/src/components/graph/GraphNode.tsx`
  - 两处节点容器由 `<div role="group">` 改为语义化 `<article aria-label=...>`，保留原有 className 与可访问名称，消除 `S6819` 非语义 role 问题。
- `frontend/src/components/graph/GraphStage.tsx`
  - 缩放工具条 `role="group"` 改为 `role="toolbar"`（保留 aria-label）。
  - 嵌套三元渲染拆为 `let stageContent: ReactNode` + `if/else` 显式分支，输出结构不变。
- `frontend/src/core/layout/AppLayout.tsx`
  - 工作区切换容器移除 `role="group"`，可访问名称直接传给 `Radio.Group` 的 `aria-label`。
- `frontend/src/core/workspace/registry.ts`
  - 路径尾斜杠正则替换改为线性 `while (normalized.endsWith('/'))` 裁剪，保留 `'/' -> '/'` 与 `'///' -> ''` 的既有边界语义；`frontend/tests/unit/core/workspace/registry.test.ts` 增加尾斜杠归一化用例。
- `backend/modules/system/iam/role/role_member_count_test.go`
  - 将种子数据、路由引擎构建与断言拆为 `seedRoleMemberCountFixture` / `newRoleMemberCountEngine` / `assertRoleMemberCountRows` / `assertRoleMemberCountRow` / `assertRoleMemberAccess`，测试行为与断言保持不变，降低认知复杂度。
- `frontend/tests/unit/core/theme/colorMode.test.ts`
  - 新增无 `document` 环境、`matchMedia` 无 `addEventListener`、stored/system/unstored 系统主题变化分支测试（`vi.resetModules()` + fresh import 隔离模块监听状态，stored dark 监听断言不重复发事件）；`colorMode.ts` branch coverage 由 69.38% 提升到 91.83%，全量分支覆盖率 89.23%，解决 Dependabot #557 的 `Frontend Unit Tests` 覆盖率阻塞。
- `.github/workflows/release-gate.yml`
  - 收紧 SonarCloud 检查：Quality Gate 必须为 `OK`，且 `BUG,VULNERABILITY` 与 `CODE_SMELL` 未解决数量都必须为 0；更新注释与日志，并将该约束写入 `tests/scripts/release-gate-workflow.test.mjs` 回归断言。
- `.github/workflows/sonarcloud.yml`
  - `SONAR_HOST_URL` 增加 `|| 'https://sonarcloud.io'` 默认回退。

## 文档同步

- `README.md` / `README.en.md`：更新 `VERSION=0.24.1` 与正式发行 `pantheon-base-v0.24.1`（2026-12-15）、GraphStage 共享能力与 `frontend/src/components/graph/` 布局、Go 1.26.11、`@xyflow/react 13.1.0` / `@dagrejs/dagre 3.1.5`、`type-check`/`lint`/`test:unit`/`build:lib` 命令、实际 ruleset required checks（`Quality Gates`、`Security Gates`、`Unit Tests`、`CI Summary`）、SonarCloud 工作流与 Release Gate 零 issue 规则、PR 模板文件名大小写。
- `docs/README.md` / `docs/README.en.md`：同步当前 `VERSION` 与最新正式发行为 v0.24.1。
- `.harness/STATUS.md`：顶部更新为 v0.24.1 已发布、v0.24.0 已发布、本次质量收口任务，以及 v0.23.0 / v0.22.0 已发布事实。
- `docs/designs/QUALITY_AND_SECURITY_STRATEGY.md` / `.en.md`：同步实际 required checks 与 Release Gate SonarCloud 零 `BUG`/`VULNERABILITY`/`CODE_SMELL` 规则。
- 独立只读 L2 评审发现并修复：README open PR 仅 advisory、PR 模板路径恢复实际小写 `.github/pull_request_template.md`、`sonarcloud.yml` 注释对齐 ruleset、manifest/task 期望文件补全、colorMode 测试隔离与断言增强、registry 路径边界语义保持；复审无新增 P0/P1/P2。
- `docs/harness/tasks/2026-12-15-base-graphstage-fit-view.task.md`：将非法 frontmatter `status: In Progress` 修正为 `Active`，通过 frontmatter 检查。

## 视觉证据说明

- 本任务标记 `ui-runtime` 仅因修改了 GraphNode/GraphStage/AppLayout 的 ARIA 语义与渲染分支结构；className、DOM 结构与样式输出不变，无可见 UI 表面变化，manifest 声明 `visualEvidenceExemption`（`governance-only`，`noRenderedSurfaceChanged=true`，`humanApprovalRequired=true`），不产出渲染截图。

## 本地验证

- `frontend`: `npm run type-check`、`npm run lint`、`npm run test:unit:coverage`（44 文件 / 294 用例通过；Statements 94.23% / Branches 89.23% / Functions 98.38% / Lines 94.11%，`colorMode.ts` branch 91.83%）、`npm run build`、`npm run build:lib` 全部通过。
- `backend`: `go test ./modules/system/iam/role/...` 通过，`gofmt -l` 无输出。
- 脚本门禁：`check:docs-frontmatter`、`test:docs-frontmatter`、`test:structure-contract`、`check:structure`、`check:duplication`、`check:harness-runtime-evidence`、`test:release-gate-workflow`、`test:security-workflow`、`test:quality-workflow` 通过。
- 任务与证据门禁：`check:task-packet`、`check:harness-evidence`、`check:harness-review` 见最终 `commands.json`。

## 远程收口状态

- Dependabot SonarCloud secrets 已配置（`gh secret list --app dependabot` 确认 `SONAR_TOKEN` 与 `SONAR_HOST_URL`）。
- 本任务主 PR #563 已合并（`6a1a384f`，全部 required checks 通过，含 Docs Governance、SonarCloud Code Analysis、PR Smoke Modules）。
- #563 合并后 main SonarCloud 新暴露 2 个 `typescript:S5906`（`expect(.length).toBe`），follow-up PR #564 改为 `toHaveLength` 并合并（`f5f68d16`）。
- Dependabot PR #556（root devDeps，合并 `88ea0922`）、#557（frontend deps，合并 `fc050b87`）、#558（GitHub Actions，合并 `65f1f7ab`）均已更新分支并合并；当前无开放 PR。
- `main` 最新 commit `65f1f7abd539501eec597339a6b9fcc51f92c5ac` 的 SonarCloud 分析：Quality Gate `OK`，未解决 `BUG`/`VULNERABILITY`/`CODE_SMELL` total = `0`（analysis `51cfc797-e6ad-4bd5-ab4a-75e160719a1d`）。
- `main` SonarCloud workflow（run `49463964689`）执行成功。

## 剩余 gap

- 维护者最终验收（Human Gate）待确认。
- 既有独立差异：`check-method-consumption` 的 `sourceCommit` pin 与 sibling `pantheon-harness` HEAD 不一致，本轮未修改 receipt/pin。
- `pantheon-ops` 侧存在历史 in-progress 任务与既有 Dependabot PR，不在本任务范围内。

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: SonarCloud main 7 项清零、Release Gate 零 issue 收紧、Dependabot 凭证与依赖更新及文档同步已通过独立评审（approved with documented P2 follow-up），随 pantheon-base-v0.24.2 发布，pantheon-ops 通过 PR #270（1af44e6e）消费；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
