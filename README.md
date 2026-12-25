# Pantheon Base

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

English version: [README.en.md](./README.en.md)

Pantheon Base 是一个面向企业后台的模块化单体底座，沉淀认证、IAM、组织、配置、审计、多语言、动态菜单，以及受控低代码生成与模块治理能力。项目目标不是只提供登录和 CRUD 壳，而是提供一套可持续演进、系统域与业务域解耦、AI 友好的后台平台基础设施。

## 版本

| 项                     | 值                                                                                                                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 当前版本               | 仓库根 [`VERSION`](./VERSION) 当前为 `0.26.8`；最新已发布正式发行为 `pantheon-base-v0.26.8`（2026-12-25，提交、资产与校验和以 [GitHub Release](https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.8) 为准），新增跨层 i18n 合同桥接，供业务 overlay 在不导入 system 内部包的前提下刷新语言缓存与识别内置默认值 |
| 发布说明               | [docs/release-notes/README.md](./docs/release-notes/README.md) — 逐版本索引（当前版本见 [v0.26.8](./docs/release-notes/RELEASE_NOTES_v0.26.8.md)）；变更全量记录见 [CHANGELOG.md](./CHANGELOG.md) |
| Release line           | `release/0.26`（兼容性元数据，实际交付以不可变 tag 与官方资产为准）                                                                                                                               |
| Shell/Harness 基线版本 | 以 [SHELL_VERSION.json](./SHELL_VERSION.json) 为准                                                                                                                                                |
| 部署文档               | [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)（Go 1.26.11、MySQL 8、Redis 7、迁移 + runtime seed、健康检查、遥测、备份恢复与 schema-aware 回滚）                                         |
| **任务状态**           | [.harness/STATUS.md](./.harness/STATUS.md) — 当前任务状态总览                                                                                                                                     |
| **归档记录**           | [.harness/ARCHIVE.md](./.harness/ARCHIVE.md) — 已完成任务归档索引                                                                                                                                 |

本仓库是 Foundation 的**唯一源码来源**。`pantheon-ops` 等消费者通过 `foundation-release.lock.json` 锁定正式源码快照，并用 `npm run rebuild:from-base` 重建。当前产品版本、逐版本变更和正式发行分别见 [`VERSION`](./VERSION)、[发布说明索引](./docs/release-notes/README.md)和 [GitHub Releases](https://github.com/duanxldragon/pantheon-base/releases/latest)。最新已发布正式发行为 `pantheon-base-v0.26.8`（2026-12-25），在 `backend/pkg/contracts` 新增跨层 i18n 钩子合同并桥接 system/i18n 实现，业务 overlay 可刷新语言缓存与识别未修改的默认品牌文案而无需导入 system 模块内部包；v0.26.7 同步了文档事实、补齐共享 `common.empty`/`common.error`/`common.skipToContent` 翻译键及内置语言快照，v0.26.5 增加路由级请求限流，v0.26.6 为依赖维护补丁。消费者锁定的 Base 版本以各自仓库的 `foundation-release.lock.json` 为准；未实测的 AWS S3/MinIO/OSS 兼容范围与维护者最终签署保留在 [Foundation 冻结报告](./docs/releases/FOUNDATION_FREEZE_REPORT.md)。

## 项目与交付入口

- [文档索引](./docs/README.md)：合同、设计、开发、验收与运维。
- [GitHub 正式发行](https://github.com/duanxldragon/pantheon-base/releases/latest)：已发布 tag 与不可变 foundation 资产。
- [当前任务状态](./.harness/STATUS.md)与[完成任务归档](./.harness/ARCHIVE.md)：当前交付证据及保留事项。

## 项目定位

- **平台层**：应用壳层、路由装配、中间件、平台工作台、跨域聚合视图。
- **系统域**：认证安全、用户角色权限、菜单、组织、配置、字典、审计等底座能力。
- **业务域**：通过 `modules/business/*` 和前端模块 manifest 接入，不直接耦合系统域内部实现。

## 核心能力

- **认证与会话**：access/refresh token、注销失效、在线会话、登录日志。
- **多租户系统**：系统域（租户、用户、角色、菜单、组织、配置、审计）按 `tenant_id` 行级隔离；业务域（`modules/business/*`）为单租户语义，不参与租户隔离（见 [租户合同 §2.6](./docs/contracts/TENANT_CONTRACT_V1.md)）。含租户CRUD API、成员管理、配额度量与展示（超限不拒绝写入，合同 §2.4.1）、审计日志、租户切换、Bootstrap自动化、Prometheus监控。详见 [租户API文档](./docs/api/TENANT_API.md) 和 [升级指南](./docs/migrations/COMPAT_TO_MULTI_UPGRADE.md)。
- **IAM 与权限**：用户、角色、菜单、页面权限、操作权限、Casbin 接口策略。
- **组织管理**：部门、岗位、用户组织归属，以及组织架构视图。
- **配置治理**：系统设置、字典管理、缓存刷新、敏感配置保护。
- **审计能力**：登录日志、操作日志、关键写操作审计、租户操作审计。
- **共享壳层与工作区切换**：可折叠侧栏、页签、命令面板、主题/密度/布局偏好与按权限解析的 `ModuleConfig.workspace` 工作区切换。
- **共享图形底座（GraphStage）**：`frontend/src/components/graph/` 提供领域无关的图舞台，支持视口缩放/平移/适应、节点与边原语、选择、拖拽连线、边删除、dagre 自动分层、工具栏/图例/Inspector 插槽、只读与空/错误态；采用百分比 fit padding 并在布局位置变化时自动 fit。节点状态语义与检查器表单由消费者提供。
- **动态菜单**：菜单 seed、前端 manifest、组件注册表和构建期契约检查；注册表文件按命名约定发现（前端 `*Registry.ts`、后端 `*registry.go`），支持 consumer overlay 注入。
- **低代码工作域**：后端物理路径为 `backend/modules/lowcode/generator` 与 `backend/modules/lowcode/dynamicmodule`，前端物理路径为 `frontend/src/modules/lowcode/generator` 与 `frontend/src/modules/lowcode/dynamicmodule`；逻辑工作域统一挂接到 `platform.lowcode`。
- **路由级请求限流**：`backend/pkg/requestlimits` 支持启动期声明并封存路由级 `MaxBodyBytes`/`Timeout` 上限，未注册路由保持现有 10 MiB 请求体与 30 秒上下文超时默认值。
- **运维工具**：健康检查、迁移验证、数据导出脚本，支持CI/CD集成。
- **业务接入**：平台保留 `business/*` 扩展点、模块生成器和治理契约；具体业务仓库独立维护。

## 技术栈

| 层级 | 技术                                                                                                  |
| ---- | ----------------------------------------------------------------------------------------------------- |
| 后端 | Go 1.26.11、Gin、GORM、Casbin、Redis Token、MySQL、Redis                                              |
| 前端 | React 19、TypeScript、Vite、Arco Design、Zustand、i18next、@xyflow/react 13.1.0、@dagrejs/dagre 3.1.5 |
| 工程 | Docker Compose、Playwright、GitHub Actions、SonarCloud、QA 流程                                       |

## 目录结构

```text
backend/
  cmd/server/              # 后端启动入口
  modules/lowcode/         # platform.lowcode：generator / dynamicmodule 后端实现
  modules/auth/            # system/auth：认证、会话、安全中心
  modules/platform/        # platform：工作台聚合数据
  modules/system/          # system/*：IAM、组织、配置、审计等底座能力
  modules/business/        # business/*：业务域扩展入口，平台主线不内置具体业务
  pkg/                     # 公共契约、数据库、响应、Token 等
frontend/
  src/core/                # 应用壳层、路由、主题、菜单与工作区装配
  src/components/graph/    # 共享 GraphStage 图舞台、节点卡片与 dagre 布局适配器
  src/modules/lowcode/     # 低代码生成器与动态模块 UI
  src/modules/auth/        # 认证与安全中心页面
  src/modules/platform/    # 平台工作台
  src/modules/system/      # 系统域管理页面
  src/modules/generated/   # 生成模块注册入口
docs/                      # 架构、权限、前端规范、验收与运维文档
scripts/                   # 根级自动化、GitHub 协作、harness 检查、release 脚本
tests/                     # 根级脚本测试、文档测试、性能脚本
.harness/                  # 方法执行证据、任务 manifest、治理状态
.agents/                   # repo-local agent 说明、skills、schemas
.github/                   # GitHub workflow、模板、CODEOWNERS、Dependabot
config/method.config.json  # pantheon-harness 方法源配置
database/system_init.sql   # 已弃用的历史参考；权威 schema 以迁移 + runtime seed 为准
grafana/                   # 本地观测配置
releases/                  # foundation release 元数据
schema/generated/          # 跨端治理生成输出
```

完整根目录分层和本地噪音目录规则见 [仓库目录布局](./docs/designs/REPOSITORY_LAYOUT.md)。

## 快速启动

工具链基线为 Go 1.26.11；本地、CI 和容器构建均以 `go.mod` 声明的版本为准。

### 1. 启动基础设施

```bash
docker compose up -d
```

默认会启动：

- MySQL: `127.0.0.1:3306`
- Redis: `127.0.0.1:6379`
- 默认数据库：`pantheon_base`
- schema 以应用迁移和 runtime seed 为准；`database/system_init.sql` 仅保留历史参考，不再作为建库入口

### 2. 启动后端

PowerShell 示例：

```powershell
$repoRoot='D:\workspace\go\pantheon-platform\pantheon-base'
$env:PANTHEON_DSN='root:dev_password_change_me@tcp(127.0.0.1:3306)/pantheon_base?charset=utf8mb4&parseTime=True&loc=Local'
$env:PANTHEON_REDIS_ADDR='127.0.0.1:6379'
$env:PANTHEON_REDIS_PASSWORD='dev_redis_password_change_me'
$env:PANTHEON_WORKSPACE_ROOT=$repoRoot
Set-Location "$repoRoot\backend"
go run ./cmd/server
```

后端默认监听 `http://127.0.0.1:8080`。
`pantheon-base` 作为底座仓库，应独占 `pantheon_base` 数据库，不与业务仓库混用。
本地示例中的密码占位符与 `docker-compose.yml` 默认值一致；生产环境必须通过环境变量或 `.env` 覆盖这些值。
如果你在 `git worktree` 中运行动态模块生成、卸载或彻底删除，务必显式设置 `PANTHEON_WORKSPACE_ROOT` 指向当前 worktree 根目录，避免 generated 源码和注册表被写入另一套仓目录。

### 低代码模块相关环境变量

| 变量                              | 默认值（按环境）           | 含义                                                                 |
| --------------------------------- | -------------------------- | -------------------------------------------------------------------- |
| `PANTHEON_ENABLE_DYNAMIC_MODULES` | 生产 `false` / 其他 `true` | 是否允许运行时注册/激活动态业务模块。生产默认关闭，必须显式开启      |
| `PANTHEON_WORKSPACE_ROOT`         | 自动按 git 根推断          | 低代码生成器写入源码/schema 的工作区根目录；显式给定时必须为绝对路径 |
| `PANTHEON_NODE_BIN`               | 走 `PATH` 中的 `node`      | 强制指定 Node.js 绝对路径，主要用于多版本 Node 或容器化部署          |

完整说明见 `.env.example` 与 [低代码模块代码生成平台指南](./docs/designs/LOWCODE_GENERATOR_GUIDE.md)。

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端默认监听 `http://127.0.0.1:5173`。

### 4. 默认登录

非生产环境未设置 `PANTHEON_INITIAL_ADMIN_PASSWORD` 时，后端迁移会创建开发默认账号：

```text
用户名：admin
密码：123456
```

生产环境必须在启动前设置 `PANTHEON_INITIAL_ADMIN_PASSWORD`，长度不少于 12 位。
`PANTHEON_INITIAL_ADMIN_PASSWORD` 也必须在生产环境显式覆盖，不能沿用开发默认值。

## 常用命令

```bash
# 后端测试
cd backend
go test ./...

# 前端类型检查、lint、单元测试、构建与库构建
cd frontend
npm run type-check
npm run lint
npm run test:unit
npm run build
npm run build:lib

# 系统页 smoke
npm run test:smoke:system

# 平台壳层与全局 UI smoke
npm run test:smoke:platform

# 全量后台 smoke（platform + system + business）
npm run test:smoke:all

# 生成 foundation release metadata
# 以下为下一版本占位示例；替换版本与候选提交后再执行
npm run release:foundation:manifest -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>

# 一次性生成 release metadata + dist bundle
npm run release:foundation:cut -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>

# 正式发布 foundation release：同步本地产物、Git tag 与 GitHub Release
npm run release:foundation:publish -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>
```

## 代码质量与安全门禁

### GitHub Required Checks (main 分支合并门禁)

合并门禁以仓库内的 workflow 定义为准，**本文件不维护"最后验证日期"或通过状态快照**。这类快照一旦写进 README 就无法随代码复核，历史上一度出现"README 声称 0 个阻塞性失败、实际门禁已漂移"的情况。

`main` 分支的 `solo dev merge rules` ruleset 要求以下状态检查通过：`Quality Gates`、`Security Gates`、`Unit Tests`、`CI Summary`（另有禁止删除/强推与 PR 合并要求）：

- `Quality Gates`：文档治理（`frontmatter-check`、`check-doc-links`、`check-doc-inventory`）、前端契约（`check-structure-contract --strict`、`check-boundaries --baseline`、`check-generated --strict`）、后端测试（`go test ./...`、`go vet ./...`、`go test -race`）、编码规范（`check-encoding --strict`、`check-duplication`）。Smoke 为 report-only，不阻塞合并。
- `Security Gates`：`gitleaks`（fail-closed）、`zizmor`（high/critical fail-closed）、CodeQL Analysis + Alert Gate、依赖漏洞（report-only，release 时复审）。
- `Unit Tests` / `CI Summary`：前后端单元测试与聚合 CI 结果。
- SonarCloud：由 [.github/workflows/sonarcloud.yml](./.github/workflows/sonarcloud.yml) 在 PR 与 `main` 上执行 `SonarCloud Code Analysis`（当前不属于 ruleset 必需检查，但用于代码质量和 Release Gate 证据）。

定义见 [.github/workflows/ci.yml](./.github/workflows/ci.yml)。**当前是否通过，以 `main` 上最近一次 required checks 的 run 为准**（仓库 Actions 页面对应 run），本文不作通过状态承诺。

### Release Gate (Foundation Release 额外要求)

额外要求定义在 [.github/workflows/release-gate.yml](./.github/workflows/release-gate.yml)：

- SonarCloud：候选 commit 必须有 `main` 分支分析，Quality Gate 为 `OK`，且未解决的 `BUG`/`VULNERABILITY`/`CODE_SMELL` 数量均为 0
- govulncheck（要求 0 reachable vulnerabilities）
- npm audit（root + frontend）
- Full Smoke Suite（platform + system + business）
- 目标候选上的必需 CI 检查全部通过（open PR 仅以 advisory warning 提示，不阻塞发布）

整改与验收进展见 [当前状态](./.harness/STATUS.md)；已完成任务及历史检查点见 [归档索引](./.harness/ARCHIVE.md)。

## 权限模型摘要

Pantheon Base 将权限拆成四层：

1. **导航授权**：是否能在侧边栏看到菜单，存储在 `system_role_menu`。
2. **页面授权**：是否能进入页面路由，来源于菜单元数据 `pagePerm`。
3. **操作授权**：是否能使用页面按钮或动作，来源于按钮节点 `perms`。
4. **接口授权**：后端 API 访问控制，由 Casbin 策略维护。

角色管理页已将导航、页面、操作三类授权统一为树形面板，支持搜索、全展开/全收起和父级批量勾选。

## 文档入口

- `DESIGN.md`：顶层架构与领域边界。
- `docs/README.md`：完整文档索引。
- `docs/README.en.md`：英文索引入口。
- `.agents/skills/README.zh.md`：本仓库的 repo-local agent skills 入口，覆盖 PR 收口、GitHub comments 自动处理与 CI 红灯排查。
- `docs/designs/PERMISSION_MODEL.md`：权限模型设计。
- `docs/designs/FRONTEND.md`：前端架构与 UI 规范。
- `docs/designs/BACKEND.md`：后端模块化单体规范。
- `docs/designs/WORKFLOW.md`：开发流程与 AI 协作方式。
- `docs/designs/REPOSITORY_LAYOUT.md`：根目录分层、文件放置规则与本地噪音目录说明。
- `docs/designs/QUALITY_AND_SECURITY_STRATEGY.md`：代码质量与安全治理策略。
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`：底座 release 与 consumer upgrade 模型。
- `SECURITY.md`：GitHub Security policy 入口。

## 推荐阅读顺序

建议按这个顺序进入：

1. [README.md](./README.md)
2. [DESIGN.md](./DESIGN.md)
3. [docs/README.md](./docs/README.md)
4. [AGENTS.md](./AGENTS.md)
5. 如需英文入口，再看 [README.en.md](./README.en.md) 和 [docs/README.en.md](./docs/README.en.md)

## 提交规范

本仓库使用 Conventional Commits，格式如下：

```text
type(scope): subject
```

示例：

```text
feat(system-iam): unify role authorization trees
fix(system-org): validate post department ownership
docs(platform): improve repository README
test(system-iam): add role authorization smoke coverage
```

常用 `type` 包括 `feat`、`fix`、`docs`、`refactor`、`test`、`chore`。仓库提供 `.gitmessage` 和 `.githooks/commit-msg`，本地可通过以下命令启用：

```bash
git config commit.template .gitmessage
git config core.hooksPath .githooks
```

## GitHub 展示建议

建议在 GitHub Repository Settings 中配置：

- **Description**：`Enterprise admin foundation with modular monolith, IAM, audit, i18n, dynamic menus, and controlled low-code module generation.`
- **Website**：如暂无线上环境，可暂留空。
- **Topics**：`go`、`gin`、`gorm`、`react`、`typescript`、`vite`、`arco-design`、`casbin`、`iam`、`audit`、`i18n`、`admin-dashboard`、`modular-monolith`、`low-code`、`enterprise-platform`
- **Features**：启用 Issues、Pull Requests、Actions；如暂不开放协作，可关闭 Wiki。
- **Community Files**：已入库的社区文件为 `README.md`、`README.en.md`、`CONTRIBUTING.md`、`SECURITY.md`、`LICENSE`、`.github/CODEOWNERS`、`.github/dependabot.yml`、`.github/pull_request_template.md`，以及 `.github/ISSUE_TEMPLATE/` 下的三份模板（`bug_report.md`、`feature_request.md`、`question.md`）。**尚未提供** `CODE_OF_CONDUCT.md`。

当前对外定位建议：

- `Enterprise admin foundation`
- `Modular monolith backoffice platform`
- `Controlled low-code generation workflow`

当前不建议直接宣称：

- `runtime low-code platform`
- `hot-pluggable low-code PaaS`
- `visual builder for non-engineers`

原因是当前版本已经具备受控生成链路和模块治理能力，但生成后的模块仍需后端重启与前端重建才能完成激活。

## 安全提示

- 不要把 GitHub 密码、Token、生产数据库 DSN、生产 Redis 密码写入代码、README 或 Git remote。
- GitHub 已不支持账号密码推送，请使用 GitHub CLI、Credential Manager 或 Personal Access Token 认证。
- `.env`、本地数据库、日志、构建产物和可执行文件已在 `.gitignore` 中排除。
