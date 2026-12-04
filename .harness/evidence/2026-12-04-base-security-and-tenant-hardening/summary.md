# Summary: 2026-12-04-base-security-and-tenant-hardening

## Outcome
Completed all multi-tenant, DataScope, health probe, session filter, OTLP, and distributed maintenance lock hardening items without large-scale refactoring.

## Key Changes
- `backend/modules/lowcode/generator/module.go` & `backend/modules/lowcode/dynamicmodule/module.go`: Mounted `middleware.PlatformCapabilityMiddleware()` on read/write API groups and scoped `platform.tenant_mode` reads to `tenant_id = 0`.
- `backend/modules/auth/login/login_handler.go` & `backend/modules/auth/session/session_service.go`: Bound `.WithTenantContext(tenant.FromGin(c))` in `CleanupLoginLogs` and `CleanupHistoricSessions`; scoped `CleanupHistoricSessions` with `s.Scoped(...)`; fixed `ListAllSessions` Browser/OS/Device filter discrepancy via `applyAdminSessionClientFilters`.
- `backend/modules/auth/security/security_service.go` & `backend/modules/platform/routes.go`: Scoped `audit.security_event_retention_*` and `platform.tenant_mode` queries to `tenant_id = 0`.
- `backend/modules/system/system_modules.go`, `backend/modules/system/iam/user/user_handler.go`, `user_service.go`: Moved single/batch user endpoints (`GET/PUT/DELETE /user/:id`, `reset-password`, `batch-status`, `batch-delete`) onto `systemDataScoped` and enforced `database.WithDataScope`; emitted `contracts.NotifyUserStatusChange` on user disable.
- `backend/internal/middleware/data_scope_middleware.go`: Fixed empty-role non-admin fail-closed default to `DataScopeModeSelf`, fixed multi-role `custom` + `dept`/`dept_and_children` union via `resolveCombinedCustomDeptIDs`, and changed `hasTenantLocalRole` bypass to `allTenantLocalRoles`.
- `backend/modules/platform/health.go` & `k8s/backend/deployment.yaml`: Added `/healthz` (liveness) and `/readyz` (readiness) on engine root and `/api/v1` while retaining `/api/v1/health`, and aligned K8s deployment probes.
- `backend/pkg/maintenance/locker.go` & `maintenance.go`: Added `DistributedLocker` + `NewRedisLocker` (SET NX PX + Lua CAS release) wired into `cmd/server/main.go`.
- `backend/pkg/telemetry/tracer.go`, `backend/pkg/database/redis.go`, `backend/cmd/server/main.go`: Configured W3C TraceContext/Baggage propagator, configurable OTLP insecure/sampler flags, constant-time `/metrics` Bearer comparison, and graceful Redis & shutdown-hook drain.

## Verification
- Windows MinGW + CGO `go vet ./...` and `go test -race -count=1 ./...` against isolated MySQL 8.0 (`PANTHEON_TEST_DSN_REQUIRED=1`): all packages pass.
- `npm run check:security-patterns`, `check:structure`, `check:harness-docs`, `check:harness-encoding`, `check:task-packet`, cross-repo DTO/Response/Permission/Audit contracts: 0 findings.
