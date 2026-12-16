Pantheon Base v0.26.0 converges frontend Design System directory ownership and adds strict governance gates over v0.25.0.

- Moved design tokens, generated CSS, utilities and token barrel from `frontend/src/design-system/` to `frontend/src/core/theme/` and removed the legacy directory; updated `index.css`, token scripts, token unit test, Foundation release ownership and structure contract.
- Added `check:frontend-architecture` and upgraded `check:design-tokens` to a baseline-backed strict ratchet wired into frontend prebuild; no new legacy tokens, hardcoded colors, non-standard spacing or undefined variable references are allowed.
- Added frontend architecture and Design System governance docs under `docs/architecture/` plus explicit AI UI rules in `AGENTS.md` / `CLAUDE.md`.
- Shared frontend ownership now includes `frontend/config/design-token-baseline.json` and `frontend/scripts/check-frontend-architecture.mjs`; the official bundle carries both so strict gates run unchanged in consumers.
- No token values, theme runtime behavior, public component APIs, backend, API, permission, menu, audit or i18n contracts changed.
