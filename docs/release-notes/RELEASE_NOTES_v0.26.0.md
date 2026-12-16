# Pantheon Base v0.26.0

Pantheon Base v0.26.0 converges frontend directory ownership for the Design System and adds governance gates over v0.25.0.

- **Directory convergence**: design tokens, generated token CSS, utilities and token barrel move from `frontend/src/design-system/` to `frontend/src/core/theme/` (`tokens/tokenSource.ts`, `tokens/index.ts`, `tokens/tokens.generated.css`, `utilities.css`, `index.ts`). Theme runtime (`core/theme/theme.ts`, `colorMode.ts`, `ThemeSwitcher.tsx`) remains unchanged.
- **References updated**: `src/index.css`, token generation/check/contrast scripts, token unit test, Foundation release manifest/ownership, structure contract and active docs all point to `core/theme`; legacy `src/design-system` is removed.
- **Governance gates**: `check:design-tokens` becomes a strict ratchet backed by `frontend/config/design-token-baseline.json` (existing legacy debt recorded with expiry 2027-03-31; new violations fail); new `check:frontend-architecture` enforces canonical paths, layer boundaries and blocks business modules from declaring global `--ds-*` tokens; both are wired into frontend prebuild. `frontend/config/design-token-baseline.json` and `frontend/scripts/check-frontend-architecture.mjs` are included in Foundation shared frontend ownership. Governance/architecture docs and AI rules (`AGENTS.md`, `CLAUDE.md`) are added.
- **No token values, component APIs, backend, API, permission, menu, audit or i18n contract changes.** Consumers must consume the new Foundation release, rebuild, and verify Light/Dark plus responsive visuals.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-16-base-v0260-release/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-16-base-v0260-release/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-16-base-v0260-release/notes/consumer-impact.md).
