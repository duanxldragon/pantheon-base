# Pantheon Intake Card

## 1. 目标仓与分层归属
- Target Repo: pantheon-base
- Layer: system/config
- Risk Tier: L2
- Do Not Touch: pantheon-ops, foundation-release.lock.json, active databases

## 2. 本次唯一交付切片（In / Out）
- Deliverable Slice: Make the embedded i18n snapshot reflect locale-owned translations including imported extensions, detect stale snapshots, patch Dependabot 63-67 and publish v0.26.11 after CI.
- Out of Scope: Business translations, runtime UI fallback changes, schema changes, consumer upgrade in this PR.

## 3. 强制复用既有 Helper / 组件
- Must Reuse: export-i18n-builtin-snapshot.mjs, getBuiltinLocaleValue, GetOverview, ListMissingLocales

## 4. 受限角色 RBAC 与多租户反例
- Minimum Role & Permissions: system:i18n:list unchanged
- Negative / Boundary Cases: Cross-language fallback cannot fill missing locale. No API changes, existing 403 checks retained.

## 5. UI 六态与交互锚点
- UI States & Prototype: Existing governance drawer, keep loading / empty / error / forbidden / submitting / success flows. Display zero explicitly after opening the drawer.

## 6. 多源 i18n、验证命令与未决疑问
- i18n & Contract Sync: Merge same-locale imports, overrides and generated resources into embedded JSON. Keep DB overrides and menu permissions unchanged.
- Verification Command: npm run verify:slice, node --test, go test ./modules/system/i18n
- Open Questions: none
