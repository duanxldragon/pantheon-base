# 2026-12-25-base-v0268-i18n-contract-bridge 总结

## 背景

pantheon-ops PR #310 的 Docs Governance `Check cross-layer boundaries` 失败：`backend/modules/business/opsinit/module.go` 直接导入 `backend/modules/system/i18n`，违反“业务后端不得直接导入 system 模块内部包”的边界规则。v0.26.7 将辅助函数放在 system/i18n 内，无法被业务 overlay 合法调用；因此发布 v0.26.8，将跨层入口移到 `backend/pkg/contracts`。

## 实现

- `backend/pkg/contracts/i18n_hooks.go`：新增 `I18nHooks`、`RegisterI18nHooks`、`ReloadI18nDefaultCache`、`BuiltinI18nLocaleValue`，拒绝 nil 与重复注册。
- `backend/pkg/contracts/i18n_hooks_test.go`：覆盖 nil/重复注册与委托调用。
- `backend/modules/system/i18n/i18n_cache.go`：`init()` 注册实现；保留现有 `ReloadDefaultCache`/`BuiltinLocaleValue` 兼容包装。
- 版本与文档：`VERSION=0.26.8`、CHANGELOG、README 中英文、docs 索引、STATUS、发布说明与 cut notes。

## 验证

- `go test ./pkg/contracts ./modules/system/i18n ./modules/system` PASS。
- Harness/docs/boundary/evidence/review 检查由 CI 与本地门禁验证。
- 发布：待 Release Gate、tag 与四资产发布后补记。
