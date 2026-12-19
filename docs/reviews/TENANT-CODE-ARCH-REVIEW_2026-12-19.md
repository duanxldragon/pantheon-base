---
title: TENANT 多租户独立 CODE/ARCH 审查记录（2026-12-19）
doc_type: Assessment
layer: platform
status: Active
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/TENANT_CONTRACT_V1.md
---

# TENANT 多租户独立 CODE/ARCH 审查记录（2026-12-19）

## 审查对象与基线

- 基线：`pantheon-base` `main` / `pantheon-base-v0.26.3`，release commit `f6ed744cf7ea2a067e894e6f1c6a5f0a96229498`。
- 范围：多租户核心实现与架构，包括 `TenantScopedBusinessGroup`、Business Token/Session 重新校验、授权 Reader、严格路由 Fail Closed、`TenantScope`/`DataScope`、租户上下文来源、compat/multi 行为、上传租户命名空间/下载守卫、租户设置覆盖隔离。
- 审查方式：独立只读 CLI Reviewer（Claude Code headless，`--model sonnet`，网关实际模型 `deepseek-v4.1-flash`）分两轮读取源码，不修改文件；主代理随后对照完整实现逐项复核并执行定向测试。首轮仅开放 8 个文件，第二轮开放 9 个完整文件，首轮部分结论因未读关联文件产生，已在下方逐条处置。

## 首轮发现与主代理复核处置

| 编号 | 首轮发现 | 复核结论与证据 | 处置 |
|---|---|---|---|
| 1 | `ModeLoader`/`tenant.Resolve` 异常或空值回退 compat | 业务严格路由不使用缓存 `ModeLoader`：`resolveBusinessTenantContext` 使用 `NewStrictSettingModeReader`（`backend/pkg/tenant/mode_reader.go`），读取失败/非法值返回 `ErrModeUnavailable` 并拒绝；`Authorize` 亦复核模式。遗留 `ModeLoader` 仍为 fail-safe compat 语义。 | 业务路由确认 Fail Closed；遗留 `ModeLoader` 记为已知残余风险（见下） |
| 2 | nil 租户上下文时下载守卫放行 | 上传/下载路由实际挂在 `contracts.SystemAuthGroup`（TokenAuth → `PlatformScopeTenantContextMiddleware`）；multi 模式缺少租户上下文会在中间件拒绝，正常路由不可达 nil。`ServeUploadedFile` 下载前先执行 `EnforceTenantObjectScope`。 | 增加 reviewer 要求的架构确认；保留 handler 直接调用作为 defense-in-depth 风险记录 |
| 3 | S3 下载重放恶意 `Content-Type` | 首轮发现真实问题：上传曾信任 multipart `Content-Type`，代理按对象存储元数据回放 inline 类型。主代理已修复：`ContentTypeForExtension` 由已校验扩展名生成，上传写入与本地/S3 下载响应均不再信任客户端或对象存储元数据；新增回归测试。 | 已修复并测试 |
| 4 | `scope` 参数可穿越 | `normalizeScope` 仅保留字母数字 `-_` 并按 `/` 分段；`NormalizeObjectKey` 拒绝 `..`、空段和非法字符；本地路径再经 `secureJoin` + symlink 解析校验，handler 再验 `filepath.IsLocal`。 | 误报；现有测试覆盖非法场景 |
| 5 | `X-Tenant-Id` 未校验租户生命周期 | 遗留中间件在解析后调用 `ValidateExplicitTenant`；业务路径在 `authorizeHeaderResolution` 调用 `EnsureTenantLoginable`，且 `Authorize` 每次执行。 | 已覆盖；低风险时序差距记录如下 |
| 6 | `Reauthorize` 未刷新主体 | `Reauthorize` 调用 `reader.Authorize`，而 `Authorize` 每次调用 `RefreshPrincipal` 重新校验 Redis Session、黑名单、用户状态、成员与角色绑定；租户上下文保持冻结。 | 误报；已确认 |
| 7 | `/system/upload` 无 Casbin | 这是既有合同：上传是“已认证即能力”，由 `SystemAuthGroup` 保护，测试 `TestUploadContract_AuthenticatedCapabilityWithoutCasbin` 锁定，无上传权限种子。 | 既有合同；已记录为接受风险候选 |
| 8 | `WithTenantScope(nil)` fail-open | nil 仅预留给平台内部/无请求路径；legacy 路由与业务路由均通过中间件解析上下文，业务严格路由还会拒绝缺失依赖/模式。 | 既有设计；约束已记录 |
| 9 | 设置审计 payload 使用未绑定租户的 service | 真实问题：`UpdateSettingGroup` 调用 `h.service.BuildAuditPayload` 与更新用 `h.boundService(c)` 不一致，multi 下会读取全局行。 | 已改为 `h.boundService(c).BuildAuditPayload`；定向测试通过 |
| 10 | `system_user_role` 未过滤软删列 | 迁移与模型 `system_user_role` 仅有 `tenant_id/user_id/role_id` 主键列，无 `deleted_at`/`status`；角色表 `system_role` 已过滤 `status=1 AND deleted_at IS NULL`。 | 误报；副本表无软删列 |

## 独立复审结论（第二轮）

- 复审判定：**APPROVED WITH FINDINGS**。
- 复审确认：
  - 业务模式读取路径已严格 Fail Closed，不再回退 compat。
  - 上传 `scope` 穿越已阻断。
  - `Reauthorize` 每次经 `Authorize` → `RefreshPrincipal` 重新验证主体、会话、成员与角色。
  - S3/本地下载 `Content-Type` 已由扩展名生成，恶意对象元数据不再影响响应头；非图片强制 `attachment`。
  - 独立复审剩余条件项：`system_user_role` schema（已核对无软删列）、`SystemAuthGroup` 路由装配（已核对含租户中间件）、审计 payload 绑定（已修复）。
- 复审记录的残余风险：
  1. 遗留 `ModeLoader`/`tenantContextMiddleware` 在模式读取失败时仍回退 compat（仅遗留系统/租户路由；业务严格路由不受影响）；需由维护者确认是否在后续安全修复中收紧。
  2. `EnforceTenantObjectScope` / `uploadScope` 对 nil 上下文放行，正常路由由 `SystemAuthGroup` 中间件保证非 nil；如后续复用 handler 需保持该前置条件。
  3. `OpenS3Object` 的租户检查依赖调用方先执行 `EnforceTenantObjectScope`；已修正注释并明确禁止信任其返回的 contentType。
  4. 未实测项：真实浏览器上传消费者与低代码向导交互、AWS S3/MinIO/OSS 真实端到端集成；真实 RustFS 1.1.0 上传与平台代理下载已通过（见 final-closure 证据）。

## 验证证据

- `go test -count=1 ./pkg/upload ./modules/system/config/setting ./internal/middleware`：通过。
- 真实 RustFS 1.1.0（本机隔离实例）：
  - `TestServiceStoreUsesRealS3WhenConfigured`：PASS。
  - `TestServeUploadedFileS3_RealStorageUploadAndDownload`：PASS（真实上传、平台代理下载、跨租户拒绝）。
- 新增回归：`TestServiceStoreIgnoresClientSuppliedContentType`、`TestServeUploadedFileS3_IgnoresHostileObjectContentType`：PASS。
- 文档 frontmatter / encoding 检查：通过。

## 结论

核心多租户实现满足当前 Base v0.26.3 公共合同；独立审查发现的两项真实问题（上传内容类型回放、设置审计租户绑定）已修复并验证。基础冻结的剩余事项为遗留 `ModeLoader` fail-safe 风险确认、浏览器级上传/低代码向导验收及未实测的 S3 厂商兼容范围，需在维护者最终签署中明确接受或安排后续补测。
