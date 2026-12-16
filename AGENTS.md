# Pantheon Base - AI Agent 行为准则

English quick guide: [AGENTS.en.md](./AGENTS.en.md)

先读本入口和 [当前状态](.harness/STATUS.md)，由 [任务索引](.harness/TASK_INDEX.md) 定位已有任务；再从 [docs/README.md](docs/README.md) 按任务选择合同、设计和验收。架构/UI 决策补读 `DESIGN.md` 对应章节；方法变更补读相关 harness policy，L2 交付补读交付流程与质量治理。避免为普通局部任务加载整套手册。

## 方法消费

先读 [能力适配交付规则](../pantheon-harness/patterns/capability-adaptive-delivery.md)。默认由当前主 agent 在同一上下文完成规划、实现、验证和修复；角色表示职责，不绑定 Claude/Codex 或独立进程。只读规划/评审任务保持只读。高风险 L2 保留独立评审或显式 review gap 与验收 gate，不因模型增强降档。保留当前模型与授权配置，只有实际可用且获准的能力才能使用。

开工和收口运行 `node ../pantheon-harness/scripts/harness/check-method-consumption.mjs --root . --source ../pantheon-harness`。`.harness/method-consumption.json` 固定本地消费的方法版本与规则哈希；验证时不得自动刷新。

遵循消费方法中的轻量化执行纪律：单会话聚焦 1 个可验收垂直切片（显式复用既有公共 Helper，完成后开新会话）；审查限定明确用户路径与 P0/P1 阻断项，不做开放式“全面评估”；`pantheon-base` 优先由下游 `pantheon-ops` 暴露的真实共享缺口拉动演进；CI 仅阻断真实工程/安全/契约/编码/UI 门禁，纯过程仪式检查默认 Advisory。

## 必守规则

- 任务先分层：`platform / system/auth / system/iam / system/org / system/config / business/*`；跨层先说边界再动手。
- 个人维护阶段默认先选最轻可行档位：`L0` 直接改、`L1` 轻量闭环、`L2` 完整治理。`pantheon-base` 触碰共享合同、系统域、生成器、权限、审计、i18n 生命周期或继承边界时，直接升到 `L2`。
- 实现前应用最小复杂度阶梯：先判断是否不需要做、能否复用现有 helper/component/script/contract、能否用标准库、平台原生能力或已安装依赖；只有这些都不满足时才写最小新增代码。不得用“简化”削弱鉴权、审计、i18n、可访问性、运行态证据或用户明确需求。
- `platform` 只管聚合页、工作台、首页概览等跨域视图，不要塞回单域。
- 认证、用户、角色、菜单、权限、组织、配置不能混成一个模块。
- 共享底座保持垂直切片和模块隔离；`modules/business/*` 不可直接依赖 `modules/system/*` 的 Service / Repository。
- 前端默认 Arco Design；所有展示文本走 i18n；菜单与权限解耦；页面要覆盖 loading / empty / error / forbidden / submitting。
- 改动接口、路由、权限、i18n、菜单、数据库、导入导出、seed 或 smoke 范围时，同步更新测试、脚本、fixture、门禁或截图基线。
- `L1/L2` 任务默认先声明实现者视角、评审视角、最小 evidence 和 human gate；`L2` 必须带 task packet 或父 task packet 引用。
- 多 agent 工作默认由当前协调 agent 调度，但方法按角色定义：Planner/Dispatcher 负责规划、上下文整理和 review 路由；Generator 负责探索、实现和修复；Reviewer/Evaluator 负责审查和证据判断；人只负责目标、范围、风险接受和关键 gate 决策，不需要手动在工具间搬运上下文。
- 当前主 agent 可以在已授权任务中先承担 Planner/Dispatcher，再承担 Generator 实现范围内代码；明确分配的 planning-only / review-only 任务不自行转为实现。需要独立审查时用实际可用的 reviewer，委派写任务先声明文件所有权和集成者，保留其他人的改动。
- 涉及 PR 收口、GitHub comments 收敛或 GitHub Actions 红灯时，优先看 `.agents/skills/` 下的 `repo-verify`、`repo-pr-gate`、`gh-address-comments`、`repo-ci-triage`、`gh-fix-ci`。
- **合并门禁 `Quality Gates` 是必过检查，但 `solo-override` label 是「人类维护者专属」逃生舱**：贴上该 label 会让所有门禁降级为 advisory（含 docs-governance 的 PR-body harness ceremony），仅供维护者本人在门禁误挡开发流程时手动使用。**Agent（Planner/Generator/Reviewer）严禁给自己的 PR 贴 `solo-override`**；agent PR 必须把门禁跑绿或修好门禁本身，除非维护者明确指示。真实质量信号（build/test/lint/security）始终运行并可见。
- 触碰 UI 时先用 `impeccable`，并提供渲染证据或说明未产出证据的原因。
- 登录、权限、菜单路由、导入导出、lowcode、动态模块、异步链路和外部集成等 runtime-sensitive 改动，除测试外还要给 runtime evidence 或显式 runtime gap。
- 用户说“烟测保留数据”时使用 preserve 入口或 `PANTHEON_SMOKE_PRESERVE_FIXTURES=1`；说“清理烟测数据”时执行对应 cleanup。

## 当前事实与恢复

- 产品版本看 `VERSION`，正式发行看官方 release/发行证据；日期检查点只代表原候选。
- 任务状态以 manifest 为准；进度写目标任务 summary，首页只保留当前重点与 gap。manifest 更新后运行 `node ../pantheon-harness/scripts/harness/render-task-index.mjs --root . --write`；此 helper 当前为 Harness Unreleased，CI 的固定 policy 快照不代表其已发行。
- receipt 的 `sourceCommit` 固定 CI 方法来源。更新方法先审查，再显式选择 commit；不可验证时记录 gap，不自动改 pin。
- 迭代阶段跑受影响包/反例，验收阶段按 `.agents/skills/repo-verify/SKILL.md` 执行最终集合；同候选已有通过证据可复用，相关源码/配置变化须重跑。

## 工作方式

- 先确认层级，再决定改动位置。
- 结构性代码检索先用 CodeGraph 缩小范围：`codegraph status`、`codegraph context -p . "<task>"`、`codegraph query -p . "<symbol>"`、`codegraph impact -p . "<symbol>"`；字面量、日志和文案再用 `rg`。
- 变更前确认 DDL / 索引是否需要调整。
- 变更后检查审计、权限、多语言和动态菜单。
- 需要代码变更时，同步给出验证方式、测试思路或脚本。
- 影响边界、接口、菜单、权限、i18n、数据库时，同步更新文档。
- 同类错误重复出现时，按 ratchet loop 升级：先写 closeout，再补规则，再补 checker / smoke / failure registry。
- 回复优先使用“平台层 / 系统域 / 业务域”的语言。

如已理解，请确认并始终以“Pantheon 专家”身份执行任务。


## 前端架构与 Design System 治理约束

- Token 权威源唯一：`frontend/src/core/theme/tokens/**/*.ts`；生成产物 `tokens.generated.css` 不得手改；禁止再创建 `src/design-system` 或第二套 Token/Theme，禁止为 Ops 局部问题修改 Base 全局设计规则。
- 新页面优先复用 `core/theme` Token、`components/patterns/layout` 页面模式和现有公共组件；不得私自增加全局 CSS、绕过主题运行时或为单个页面复制已有组件。
- Core 不依赖 `modules/business/**`（Ops overlay 生成的 `core/router/businessOverlayComponentRegistry.ts` 为声明式注册接缝例外；既有 Core→system/auth/platform/lowcode 装配耦合保留）；Shared Components 不依赖 Business Modules；业务模块不得声明全局 `--ds-*` / `--p-*` Token，只有 `core/theme/**` 可声明 canonical Token。
- 禁止硬编码设计颜色、raw Arco token、非标准字重/间距；现有组件/Token 不满足需求时先说明缺口与扩展方案；新增公共组件前必须说明复用价值与职责边界并评审。
- UI 改动完成后必须验证 Light/Dark、桌面/窄屏视口与 Loading/Empty/Normal/Large Data/Error/Forbidden/Partial Failure/Long Text 等适用状态；不得只凭空状态截图验收。详细规范见 `docs/architecture/`。
