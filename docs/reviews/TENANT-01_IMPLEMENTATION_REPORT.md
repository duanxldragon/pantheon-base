---
title: TENANT-01 多租户基础能力安全收口实施报告
doc_type: Assessment
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/contracts/TENANT_CONTRACT_V1.md
---

# TENANT-01 多租户基础能力安全收口实施报告

## 任务目标

复核业务租户认证、授权 Reader、严格路由链、TenantScope/DataScope、审计与安全测试，确认是否存在真实缺陷；不重复开发已实现能力。

## 检查结果

| 要求 | 现状 | 结论 |
|---|---|---|
| Business Token 每次请求重新校验 Session、TTL、黑名单 | `businessauth.ReadSession` 调用 `authtoken.ValidateSession`、检查 `PTTL`、读取用户与 Session 黑名单键；`BusinessTokenAuthMiddleware` 不信任角色快照 | 已实现 |
| 授权 Reader 重新读取可信状态 | `BusinessTenantContextMiddleware` 调用 `RefreshPrincipal` 并校验 `principal.Identity == identity`；`businessClaimAuthorized` 检查租户可登录、活跃成员和有效角色绑定 | 已实现 |
| 严格路由链 Fail Closed | `TenantScopedBusinessGroup` 拒绝缺失 DB/RDB/ModeReader/Authorization Reader；Provider 注册封板；`resolveBusinessTenantContext` 对缺失身份/依赖/模式读取失败返回拒绝；`tenant.Resolve` 处理租户上下文 | 已实现 |
| TenantScope 与 DataScope 组合 | 业务路由使用冻结的 `businessauth.Input` 与 `Reauthorize`；`ReadBusinessDataScope` 重新解析数据范围；DataScope 关闭不跳过租户上下文 | 已实现 |
| 授权时效与 Provider 调用 | 业务中间件在进入 Handler 前 `Reauthorize`；Handler/Service 侧支持 `businessauth.Reauthorize` 复验（既有实现） | 已实现；外部副作用回滚边界遵循合同 |
| 审计脱敏 | 使用既有操作日志审计与设置脱敏；未发现新增明文敏感字段 | 既有能力 |
| 安全测试 | 本轮使用真实隔离 MySQL 与 Redis 运行 `go test -count=1 ./pkg/tenant ./pkg/contracts/... ./internal/middleware ./modules/auth/...` | 全部通过 |

## 修改的文件

无代码修改。本轮仅形成审计与测试证据，并登记文档状态滞后方：

- `docs/contracts/TENANT_CONTRACT_V1.md` §2.7 仍标注“实施中”，正式 Freeze 前需由维护者确认并更新为已验收口径。

## 测试证据

- 命令：`go test -count=1 ./pkg/tenant ./pkg/contracts/... ./internal/middleware ./modules/auth/...`（真实 MySQL 隔离库 + Redis DB 9）
- 结果：所有包含测试的包 `ok`，exit 0。
- 覆盖的测试包：`pkg/tenant`、`pkg/contracts`、`pkg/contracts/businessauth`、`internal/middleware`、`modules/auth/login`、`modules/auth/mfa`、`modules/auth/security`、`modules/auth/session`。

## 遗留风险

1. 未在本轮执行冻结前独立 CODE Review / ARCH Review 并留存新的签字记录。
2. `TENANT_CONTRACT_V1.md` 的 V2 状态描述与当前实现/测试状态不一致，需在发布收口时同步。
3. 既有“认证即上传能力”与兼容模式文件下载授权边界未在 TENANT-01 范围内改变，见 UPLOAD-01 报告。
