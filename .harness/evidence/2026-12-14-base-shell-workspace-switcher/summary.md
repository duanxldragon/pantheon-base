# Base shell workspace switcher and Foundation v0.23.0

The shared shell now switches between authorized workspaces. A consumer module declares `workspace` in `ModuleConfig`; the shell renders a switcher only when two or more workspaces are authorized, so the Base default stays a single-workspace install.

- `frontend/src/core/workspace/registry.ts` collects the default system workspace plus module-declared workspaces, resolves path ownership by the longest matching prefix, and hides a workspace whose home path is not accessible and not covered by its declared permission.
- `AppLayout` renders the switcher in the header and derives the active workspace from the URL. `App.tsx` resolves the post-login landing page from the accessible workspaces and the authorized fallback menu path. `/dashboard` keeps its existing platform governance aggregation.
- A workspace without a menu entry still opens when its declared permission is granted, so an authorized operator is never locked out by menu ordering; a direct link to a hidden workspace stays under `RoutePermissionGuard`.

## Checks run

- `tsc -b` passed. The full unit suite passed with 41 files and 281 cases, including 10 new registry cases for duplicate keys, invalid home paths, longest-prefix ownership, visibility and landing rules.
- `check:menu-contract` passed with 19 menus, 23 routes, 102 permissions and 23 component keys. `check:shell-visual-contract` and ESLint on the changed files passed.
- The production Vite build passed. The smoke-script suite passed 32/32 cases; the duration is dominated by process-spawning cases.
- Intake card `docs/ops-ui-3000-migration/packets/B01.md` passed `check-intake-card` with `Open questions: none`.

## Runtime evidence boundary

Base standalone authorizes only the system workspace, so the switcher does not render there and a two-workspace browser run is impossible inside Base alone. The runtime proof is produced in `pantheon-ops` after Foundation consumption, where the Ops module registers `/ops/workbench`: single-workspace fallback is covered by the registry regression, and the two-workspace Chromium run is recorded in the Ops packet evidence. This is an explicit environment boundary, not a skipped local check.

## Release

`VERSION` is `0.23.0`. Release notes and the CHANGELOG entry are prepared; publication and Ops lock follow after the merged candidate passes the hosted gates.

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: 工作区注册表、按 URL 激活、授权可见性与登录落点已随 pantheon-base-v0.23.0 发布（tag 指向 b9158fd5），并由 pantheon-ops 在 v0.24.0 消费链（PR #266 / f651726a，v0.22.0→v0.24.0 继承）继承；后续 v0.24.2/v0.26.3 的尾斜杠归一化、Radio.Group 无障碍与菜单按工作区过滤修复已验证。2026-12-19 补记独立只读收口审查（approved with documented P2 follow-up），记录非阻断 P2 后续（历史 hosted Release Gate Summary 未归档、登录落点 plan entitlement 过滤防御性改进），A1–A5 达成，最终验收随维护者收口指令完成。
- Independent closeout review: `.harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md` records approved with documented P2 follow-up and resolves the historical gateway-503 review gap; original blocked self-review remains preserved above.
- Follow-up P2 notes: hosted Release Gate Summary run ID was not archived in task evidence; `DefaultHomeRedirect` plan-entitlement filtering and distinguishing later verified fixes (v0.24.2/v0.26.3) are documented non-blocking follow-ups.
- Evidence: historical implementation, verification and release artifacts remain preserved; this closeout updates task lifecycle disposition only.
