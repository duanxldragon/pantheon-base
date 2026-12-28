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

## Publication Facts (2026-12-25)

- PR #604 merged to `main` as `1bbf57854b89941bfa7178285e05b07423743adb`; required checks green.
- Release Gate run `51725390578` completed `success` on the release commit.
- Annotated tag `pantheon-base-v0.26.8` (tag object `7c0f2804c87ce32205cecd285b483b0ed15e3006`) points to `1bbf57854b89941bfa7178285e05b07423743adb`.
- Foundation Release Cut run `51727337034` completed `success`; GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.8` created 2026-12-25T04:50:27Z (non-draft, non-prerelease), target commit `1bbf57854b89941bfa7178285e05b07423743adb`, with four checksum-valid assets:
  - `foundation-release-pantheon-base-v0.26.8.tgz` — 49,865,372 bytes, SHA-256 `bdac60374c6ef4913a7823cf3114686703550bf865ea3e91a1bf467617474ecf`
  - `foundation-release-pantheon-base-v0.26.8.tgz.sha256` — 111 bytes
  - `repo.tar` — 83,148,800 bytes, SHA-256 `655d464ff7e4e0b87a25701562df9fad812a8d1aeaf7bce4e8af03da33664f57`
  - `repo.tar.sha256` — 75 bytes
