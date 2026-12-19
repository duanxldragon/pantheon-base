---
title: Pantheon Base 最终能力补齐与冻结缺口评估（BASE-00）
doc_type: Assessment
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/TENANT_CONTRACT_V1.md
  - docs/contracts/SYSTEM_CONFIG_CONTRACT.md
  - docs/designs/MODULE_CONTRACT.md
---

# Pantheon Base 最终能力补齐与冻结缺口评估（BASE-00）

本文件按《Pantheon Base 最终能力补齐与冻结任务拆解包》的 BASE-00 要求，对当前 `main` 的真实代码、测试和运行结果做基线复核。所有结论均对应到文件、测试命令或运行回执；未验证项明确标为 UNKNOWN，不计为 PASS。

## 1. 基线记录

| 项目 | 结果 |
|---|---|
| 仓库 | `pantheon-base` |
| 分支 | `main` |
| Commit SHA | `dc10e7002a762ff13cae4a0c2f0f65f076b3747a` |
| 产品版本 | `0.26.2`（`VERSION`） |
| Go | `go1.26.11 windows/amd64` |
| Node | `v24.14.0` |
| pnpm | `10.21.0` |
| 未合并 PR / 最近提交 | 未在隔离环境复核 GitHub 远端状态（UNKNOWN）；本地 HEAD 为 `fix(security): execute trusted base dependency gate on PRs (#589)` 之后的最新 `main` |

审计开始时工作区存在与前端布局/工作区注册相关的未提交改动；本轮没有修改或依赖这些文件。本轮实际修改范围为 `backend/pkg/upload`、`backend/modules/system/config/setting`、`backend/internal/middleware` 及本任务文档。

## 2. 缺口矩阵

| 领域 | 已实现能力 | 已验证能力 | 未验证能力 | 实际缺陷 | 是否需要修改 |
|---|---|---|---|---|---|
| 多租户 | `BusinessTokenAuthMiddleware`、`BusinessTenantContextMiddleware`、`BusinessAuthorizationMiddleware`（`backend/internal/middleware/business_*.go`）；`TenantScopedBusinessGroup` 与封板 Provider（`backend/pkg/contracts/business_tenant_groups.go`）；`businessauth.ReadSession` 每次读取 Redis Session、校验 PTTL 与用户/Session 黑名单（`backend/pkg/contracts/businessauth/businessauth.go`）；授权 Reader 重新读取用户、成员、租户、角色绑定并复核授权；`TenantScope` + `DataScope` 组合 | 真实 MySQL + Redis 定向测试通过：`go test -count=1 ./internal/middleware ./pkg/tenant ./pkg/contracts/... ./modules/auth/...`（含 `modules/auth/login`、`mfa`、`security`、`session`） | 冻结前最终独立 CODE/ARCH 复审；完整 A/B/Platform 安全矩阵的独立验收记录 | 当前代码未发现新的跨租户或 Fail-Open 缺陷。文档滞后方：`TENANT_CONTRACT_V1.md` §2.7 仍写“实施中/尚未验收” | 否（仅文档状态待收口） |
| 文件上传 | 统一上传 API、local/S3 驱动、租户对象前缀 `t{tenantID}/`、下载代理接口、local 路径穿越拦截、大小与扩展名限制、Secret 加密与审计脱敏 | 定向单元测试与集成测试通过：`go test -count=1 ./pkg/upload ./modules/system/config/setting` | 真实 S3/MinIO 端到端上传下载；真实浏览器/前端上传与配置页验收；跨租户下载的真实 HTTP 端到端测试未在本轮重跑 | `pkg/upload/service.go` 中 S3 未配置公开地址时直接返回对象存储 Endpoint URL（泄露内部地址、可绕过下载代理）；`LoadConfig` 读取设置失败时静默回退默认值；上传 Handler 在 `MaxBytes` 失败时跳过大小限制；local 写入非原子且未检查符号链接逃逸；内容嗅探只覆盖图片；全局 10MB 请求体限制覆盖默认 20MB 上传上限 | **是（本轮已修复）** |
| 低代码生成 | 支持 v1/v2；业务租户 v2 仅接受 `scope=business`、`templateVersion=v2`、`dataScopeMode=tenant` 的平面 CRUD；生成物含 TenantID 服务端注入、NOT NULL、租户前导索引/唯一键、全 CRUD 租户谓词、required bootstrap 失败阻止注册；不支持关系形状拒绝 | 使用真实 MySQL 与 Redis 运行 `node scripts/testing/verify-tenant-generated-runtime.mjs`：exit 0，`receipt.success=true`；生成并执行 tenantv2-flat、tenantv2-flat-no-datascope、legacyv1-flat；`gofmt`、`go test -race`、`go vet`、`go build` 全部退出码 0，无 SKIP | 前端生成器 lint / type-check / build 未在本轮重跑（沿用仓库既有门禁）；向导交互与各状态未做人工验收 | 当前代码未发现阻断性缺陷；生成器指南与合同中的“实施中”状态待更新 | 否（文档待收口） |
| UI/组件 | `uploadSystemFile` 统一封装（`frontend/src/api/upload.ts`），个人中心与用户管理复用；v2/tenant 向导文案已补齐 5 语言资源（`frontend/src/i18n/resources/{zh-CN,en-US,fr-FR,ja-JP,ko-KR}.ts`） | 静态检索确认 key 存在；本轮未运行前端构建 | 上传组件进度/取消/错误态与设计系统视觉验收；生成器向导完整状态验收 | 未发现本轮范围内的确定性缺陷 | 否（未验证项列为剩余验收） |
| 国际化 | 5 种语言资源完整；低代码关键 key 已落地 | 静态检索确认 `generator.wizard.templateVersion.v2` 与 `generator.wizard.dataScopeMode.tenant` 存在于 5 种语言 | 全量 i18n 门禁未在本轮重跑 | 无 | 否 |
| 文档和发布 | `TENANT_CONTRACT_V1.md`、`TENANT_RESOURCE_SCOPE_MATRIX.md`、`LOWCODE_GENERATOR_GUIDE.md`、`MODULE_CONTRACT.md` 已存在；`scripts/foundation-release/` 工具齐全 | 相关文件可定位；本轮更新上传设计文档以匹配新行为 | Foundation Release 切版与不可变产物、Ops 消费构建、质量门禁全量运行 | 上传设计文档仍描述 S3 直连 URL；冻结报告缺失；合同 §2.7 状态过期 | **是（本轮已补文档；发布仍 BLOCKED）** |

## 3. 本轮发现并修复的缺陷（UPLOAD-01）

| 编号 | 文件 | 问题 | 影响 | 修复 |
|---|---|---|---|---|
| U-01 | `backend/pkg/upload/service.go` `buildS3FileURL` | 未配置 `upload.public_base_url` 时返回 `S3Endpoint/Bucket/Key` 直连 URL | 私有文件可绕过平台下载授权，且暴露对象存储内部地址 | 统一改为平台下载代理路径；仅显式配置 `public_base_url` 时返回公开基地址 URL |
| U-02 | `backend/pkg/upload/service.go` `LoadConfig` / `readSetting` | 设置读取错误被当作缺失并回退默认值 | 配置存储故障时静默放宽大小/类型限制 | 区分 `gorm.ErrRecordNotFound` 与存储错误；存储错误 Fail Closed 返回 `upload.config.unavailable` |
| U-03 | `backend/modules/system/config/setting/setting_handler.go` `UploadFile` | `MaxBytes()` 出错时跳过 `MaxBytesReader`，直接解析请求体 | 配置异常时无限制读取上传 Body | `MaxBytes()` 失败或返回值非正即拒绝请求，不读取 Body |
| U-04 | `backend/pkg/upload/service.go` `storeLocal` / `secureJoin` | 直接 `os.Create` 覆盖写；仅做词法路径检查 | 失败可能留下半文件；符号链接可逃逸存储根目录 | 同目录临时文件写入 + `Sync` + 原子 `Rename`；目标存在即拒绝；解析根目录和最近存在祖先的真实路径并拒绝符号链接逃逸；失败清理临时文件 |
| U-05 | `backend/pkg/upload/service.go` `verifyFileContent` | 只对图片做魔数嗅探 | `pdf/zip/office` 等类型可伪造内容 | 覆盖允许列表全部默认类型（图片、PDF、ZIP/DOCX/XLSX、GZ/TGZ、DOC/XLS 的 OLE 头、TAR）；无已知签名类型 Fail Closed |
| U-06 | `backend/internal/middleware/body_limit_middleware.go` | 全局 10MB 限制覆盖默认 20MB 的 `upload.max_file_size` | 配置允许上传 20MB 但实际在 10MB 被拒 | 仅对统一上传入口 `/api/v1/system/upload` 豁免通用请求体上限，由上传 Handler 按 `max_file_size` 强制限制，其余路由保持 10MB |

## 4. 测试与运行证据

| 证据 | 命令/位置 | 结果 |
|---|---|---|
| 上传/设置/中间件/租户/认证/生成器模块定向测试（真实 MySQL + Redis） | `go test -count=1 ./pkg/upload ./internal/middleware ./pkg/tenant ./pkg/contracts/... ./internal/scaffold ./modules/system/config/setting ./modules/lowcode/... ./modules/auth/...` | 全部 `ok`（exit 0） |
| 改动包 race 检查 | `go test -race -count=1 ./pkg/upload ./internal/middleware ./modules/system/config/setting` | 全部 `ok`（exit 0） |
| 改动包 vet 与全后端构建 | `go vet ./pkg/upload ./internal/middleware ./modules/system/config/setting`、`go build ./...` | 通过（exit 0） |
| 租户生成模块真实运行验收 | `node scripts/testing/verify-tenant-generated-runtime.mjs` | exit 0；`receipt.success=true`；回执：`.harness/evidence/2026-11-07-ops-formal-queue-foundation-gaps/resume-o4-generator-exports/3c31c0b1-4f5f-4825-8920-590ecb6a02f7/receipt.json`；含 `generated-race`、`generated-vet`、`generated-build` 全部 0，且 `generated-race.txt` 无 `--- SKIP`（同一回执还包含三个 fixture 的真实导出与 MySQL 表结构快照） |
| 文档 frontmatter 校验 | `node scripts/frontmatter-check.mjs` | Passed（检查 580 份文档，exit 0） |

## 5. 结论与剩余阻塞项

BASE-00 结论：多租户与低代码生成主链路已具备真实代码和真实运行证据；文件上传本轮修复了 6 类安全/可靠性缺陷并通过定向测试。正式 Freeze 仍有以下未完成项，因此 `FOUNDATION_FREEZE_REPORT.md` 状态为 **BLOCKED**：

1. 真实 S3-compatible（MinIO/RustFS 等）上传与下载集成测试未执行。
2. 上传前端消费者（个人中心、用户管理）与配置页未做真实浏览器验收；前端 lint/type-check/build 未在本轮重跑。
3. 多租户最终独立 CODE Review / ARCH Review、A/B/Platform 安全矩阵独立验收记录未在本次收口。
4. 现有质量门禁（Security Gates、CodeQL、依赖扫描、SonarCloud、Smoke）未在本轮全量重跑。
5. Foundation Release 切版/发布产物与 Ops 锁定消费构建未执行。

## 6. 收口补注（2026-12-19）

本节保留 2026-12-18 BASE-00 评估时点的原始缺口矩阵与 `BLOCKED` 结论，不改写当时事实；后续交付如下，当前权威状态以 [Releases Foundation 冻结报告](../releases/FOUNDATION_FREEZE_REPORT.md) 为准：

1. **真实 S3-compatible**：RustFS 1.1.0 真实上传、平台代理下载与跨租户拒绝测试 PASS（`docs/reviews/TENANT-CODE-ARCH-REVIEW_2026-12-19.md`）；AWS S3 / MinIO / OSS 兼容网关仍未实测，明确标记 NOT VERIFIED（本机 MinIO 下载端点 HTTP 410、Docker daemon 未运行、无 AWS/OSS 凭据）。
2. **前端消费者与配置页**：Base frontend type-check / lint / build 与定向单测通过；2026-12-19 Playwright 浏览器验证上传配置/运行时 2/2、低代码生成器向导 5/5（生成器 API 为 `page.route` mock），见 `.harness/evidence/2026-12-19-base-v0264-patch-release/summary.md`。
3. **独立审查**：`docs/reviews/TENANT-CODE-ARCH-REVIEW_2026-12-19.md` 归档独立 CODE/ARCH 两轮只读审查，真实发现（上传 Content-Type 回放、设置审计未绑定租户 service）已修复并回归；残余风险列入冻结报告 Accepted Risks。
4. **质量门禁**：v0.26.3 / v0.26.4 的 CI、Release Gate、Security Gates、SonarCloud、Full Smoke 全绿；v0.26.4 Release Gate run `50449761322` success，GitHub Release 发布 4 个校验资产。
5. **Foundation 与消费**：v0.26.3 已由 Ops PR #294 消费；v0.26.4 已正式发布，Ops 需按官方资产重新锁定/重建；维护者最终书面签署与上述未验证范围仍开放。
