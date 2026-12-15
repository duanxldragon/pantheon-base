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
