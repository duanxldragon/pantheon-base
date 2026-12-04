# Summary: 2026-12-04-base-general-admin-backlog

## Outcome
Completed both Stage A (security & admin UX polish) and Stage B (tenant-isolated enterprise admin capability modules) without refactoring existing Base modules.

## Key Changes
- **Stage A Backend & Frontend**:
  - `backend/modules/auth/mfa/mfa_manage.go`, `mfa_service.go`, `backend/modules/auth/login/mfa_manage_handler.go`, `backend/modules/auth/module.go`: Added self-service MFA status/setup/enable/disable, 8 one-time SHA-256 recovery codes + regeneration, 5-attempt challenge lockout, admin MFA reset (`POST /system/user/:id/reset-mfa`), and `POST /auth/sessions/revoke-others`.
  - `backend/pkg/platformprefs/preferences.go` & `login_handler.go`: Added `ColorMode` (`light`/`dark`/`system`) persistence.
  - `frontend`: Enabled `AppTable viewKey` across `UserList`, `RoleList`, `MenuList`, `OperationLogList`; added `system` color mode + preference persistence; clickable breadcrumbs; `<SensitiveText />` masking in user views; optional timezone display in `dateTime`/`DateTimeMeta`; debounced remote search in `TenantList`; SecurityCenter MFA enrollment/recovery/revoke-others UI across all 5 locales.
- **Stage B Backend**:
  - `backend/pkg/database/migrations/000050_base_v020_admin_extensions.{up,down}.sql`: Added versioned schema for `system_auth_mfa_recovery_code`, `system_notification`, `system_file_asset`, `system_api_key`, `system_scheduled_job`, and `system_scheduled_job_log` (version `000050` intentionally clears Ops's `000032..000047` range).
  - `backend/modules/system/config/extensions/extensions.go` & `extensions_test.go`: Tenant-isolated notifications/announcements, file asset metadata registry, SHA-256 hashed personal API keys (`pk_`), and scheduled jobs with manual trigger via `maintenance.Default()` and execution logs.

## Verification
- Backend: `go test -race -count=1 ./modules/auth/mfa/... ./modules/system/config/extensions/...` and full backend MySQL 8.0 race suite pass.
- Frontend: `npm run type-check`, `npm run lint`, `npm run build`, `npm run test:unit` (40 files / 264 tests) pass.
- Static & governance checks: `check:ui-quality-gate`, `check:security-patterns`, `check:harness-docs`, `check:harness-encoding`, cross-repo permission/audit/DTO contracts pass with 0 findings.
