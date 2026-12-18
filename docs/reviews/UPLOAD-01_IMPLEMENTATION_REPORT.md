---
title: UPLOAD-01 文件上传安全能力完善实施报告
doc_type: Assessment
layer: system/config
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/contracts/SYSTEM_CONFIG_CONTRACT.md
  - docs/designs/UPLOAD_AND_STORAGE_DESIGN.md
---

# UPLOAD-01 文件上传安全能力完善实施报告

## 目标

补齐文件上传的安全与可靠性：私有文件不走对象存储直连 URL；配置读取失败 Fail Closed；大小限制先于请求体读取；local 原子写入并阻止符号链接逃逸；按真实内容校验文件类型；统一上传请求体上限与 `max_file_size` 一致。

## 实际检查的代码路径

- `backend/pkg/upload/service.go`、`backend/pkg/upload/service_test.go`
- `backend/modules/system/config/setting/setting_handler.go`
- `backend/internal/middleware/body_limit_middleware.go`
- `backend/cmd/server/main.go`（全局 `BodySizeLimit` 挂载）
- `backend/modules/system/system_modules.go`（上传路由与鉴权链）

## 原有实现情况

- 已有统一上传 API、local/S3 驱动、租户前缀 `t{tenantID}/`、下载代理路由和租户对象前缀校验（`EnforceTenantObjectScope`）。
- 已有路径词法校验（`NormalizeObjectKey`、`secureJoin`）和图片魔数嗅探。
- 已有设置读取失败回退默认值和 S3 直连 URL 返回逻辑。

## 发现的问题与修复

1. **私有文件直连 S3 URL**：`buildS3FileURL` 在 `upload.public_base_url` 为空时拼接 `S3Endpoint/Bucket/Key`。
   - 修复：改为 `BuildFileURL(cfg.PublicBaseURL, "", key)`；未显式配置公开基地址时返回平台下载代理路径 `/api/v1/system/upload/files/...`。
2. **配置读取失败未 Fail Closed**：`readSetting` 将所有错误当作缺失。
   - 修复：仅 `gorm.ErrRecordNotFound` 与空值回退默认；其他错误返回 `upload.config.unavailable`。`MaxBytes` 同样失败。
3. **上传前未强制大小上限**：Handler 中 `MaxBytes()` 出错时跳过 `MaxBytesReader`。
   - 修复：`MaxBytes()` 出错或非正直接拒绝，不读取请求体。
4. **local 写入非原子且可符号链接逃逸**：`os.Create` 直接写目标；`secureJoin` 只做词法检查。
   - 修复：同目录 `os.CreateTemp` → `io.Copy` → `Sync` → `Close` → 目标不存在检查 → `Rename`；失败清理临时文件；目标已存在返回 `upload.file.exists`；`secureJoin` 解析根目录和最近存在祖先的真实路径并拒绝逃出存储根目录。
5. **内容嗅探只覆盖图片**：PDF/ZIP/Office 等可伪造。
   - 修复：`verifyFileContent` 覆盖默认允许类型全部签名（图片、PDF、ZIP/DOCX/XLSX、GZ/TGZ、DOC/XLS 的 OLE 魔数、TAR 的 `ustar`）；未知签名类型直接拒绝。
6. **全局请求体上限压过上传上限**：全局 10MB 限制与默认 `upload.max_file_size=20` 冲突。
   - 修复：`BodySizeLimit` 仅豁免精确路径 `/api/v1/system/upload`，由上传 Handler 按配置限制；其他路由不变。新增 `body_limit_middleware_test.go` 覆盖两条路径。

## 修改的文件

- `backend/pkg/upload/service.go`
- `backend/pkg/upload/service_test.go`
- `backend/modules/system/config/setting/setting_handler.go`
- `backend/internal/middleware/body_limit_middleware.go`
- `backend/internal/middleware/body_limit_middleware_test.go`（新增）
- `docs/designs/UPLOAD_AND_STORAGE_DESIGN.md`、`.en.md`（同步合同说明）

## 兼容性影响

- API 路径、字段名、下载代理接口不变。
- S3 返回的 `url` 从对象存储直连 URL 变为平台代理 URL（或显式 `public_base_url` 拼装 URL），属于安全修复；依赖直连对象存储 URL 的调用方需改为使用平台下载接口。
- local 对象键格式和租户前缀保持不变。

## 测试结果

- `go test -count=1 ./pkg/upload ./modules/system/config/setting ./internal/middleware ./pkg/tenant ./pkg/contracts/... ./internal/scaffold ./modules/lowcode/... ./modules/auth/...`（真实隔离 MySQL + Redis 测试库）：全部 `ok`，exit 0。
- `go test -race -count=1 ./pkg/upload ./modules/system/config/setting ./internal/middleware`：全部 `ok`，exit 0。
- `go vet ./pkg/upload ./internal/middleware ./modules/system/config/setting` 与 `go build ./...`：通过，exit 0。
- 新增测试：`TestBuildS3FileURLUsesProtectedProxyWhenPublicBaseNotConfigured`、`TestServiceLoadConfigFailsClosedWhenSettingsReadFails`、`TestServiceStoreRejectsSpoofedContentType`、`TestServiceStoreBlocksSymlinkEscape`、`TestBodySizeLimitRejectsOversizedRequest`、`TestBodySizeLimitLeavesUnifiedUploadToHandlerLimit`。

## 遗留风险（未验证项）

- 真实 S3-compatible 存储上传/下载未在本轮执行（需 MinIO/RustFS 环境）。
- 前端上传消费者与配置页未做真实浏览器回归。
- 兼容模式下任意已认证用户可按 objectKey 下载文件（既有“认证即能力”合同，见 `modules/system/seed_upload_permission_test.go`）；本轮未改变该合同，未完成按所有者/权限的下载授权细分，登记为已接受风险候选。
- 租户是否能通过更新租户级 `upload.*` 设置绕过全局策略未做专项测试；本轮未修改设置权限模型。
