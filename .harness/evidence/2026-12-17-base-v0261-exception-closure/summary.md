# Close Base v0.26.0 governance exceptions and publish pantheon-base-v0.26.1 (pre-publication state)

Date: 2026-12-17
Repository: `pantheon-base`
Task: `2026-12-17-base-v0261-exception-closure`
Branch: `fix/base-v0261-governance-exception-closure` over main `77991124d723fa30ddaf4f8d4c7b4abf43425a80` (v0.26.0 release closure)

## Scope Implemented

- Fixed all 36 historical status-color contrast advisories recorded by v0.26.0 governance:
  - Light semantic status foregrounds now map to accessible primitives: `green-700` `#007a1d`, `orange-700` `#a85200`, `red-700` `#cf1414`, `info-700` `#0566d6`.
  - Dark semantic status foregrounds map to `green-400` `#12be3b`, `orange-500` `#ff7d00`, `red-400` `#ff6b6b`, `info-400` `#5aa6ff`.
  - Soft background tokens keep their Light/Dark hue semantics; regenerated `tokens.generated.css`.
  - Measured WCAG ratios with alpha-composited soft backgrounds: Light panel statuses 5.42–5.58:1, soft-bg texts 4.76–4.87:1; Dark panel 6.04–6.75:1, soft-bg texts 4.77–4.96:1 (all pass AA).
- `check-contrast.mjs` now hard-blocks all 15 pairs × 4 brand themes × Light/Dark (120 checks); advisory warnings path removed; zero warnings output, any failure exits 1.
- `frontend/tests/unit/core/theme/tokens.test.ts` adds assertion for accessible status primitive mappings (7/7 pass).
- Refreshed the four `theme-baseline` login snapshots (`login-theme-{indigo,emerald,violet,slate}-win32.png`) against the current login UI; Playwright theme-baseline verification passes 4/4 without update.
- Updated `docs/architecture/ui-accessibility.md` to record the hard-blocking no-advisory gate and closed historical exceptions.
- Prepared `VERSION=0.26.1`, `CHANGELOG.md` v0.26.1 entry, `docs/release-notes/RELEASE_NOTES_v0.26.1.md`, bilingual release-note indexes, pre-publication README/docs wording and cut notes under `.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/`.

## Pre-Publication Verification

- `cd frontend`: `tokens:check` PASS; `check:contrast` PASS (120 hard checks, 0 advisory); strict `check:design-tokens` PASS; `check:frontend-architecture` PASS (673 files / 306 TS/TSX); token unit test 7/7 PASS; `type-check`/`lint` PASS; `build` (full prebuild + Vite) PASS.
- Playwright theme-baseline: update snapshots `4 passed (31.4s)`; verify without update `4 passed (11.0s)`.
- Root: `check:docs-frontmatter` PASS; `check:harness-docs` 0 findings; `check:harness-inventory` 0 findings; `check:harness-encoding` 0 findings across 3909 files; `test:foundation-release` 126 pass / 3 Windows leaf-symlink skipped / 0 fail; `check:task-packet` / `check:structure` / `check:evidence` / `check:review --strict` verified at review/commit closure.
- No backend/API/permission/menu/audit/i18n/theme-runtime changes.

## Publication Closure (pending)

- Base PR merge, Release Gate Summary success on merge commit, annotated tag `pantheon-base-v0.26.1`, Foundation Release Cut four checksum-valid assets, SonarCloud main Quality Gate OK / unresolved 0, consumer Ops v0.26.1 consumption + locale fix, and final report/README/STATUS closure facts will be recorded here after execution. Not yet claimed complete.
