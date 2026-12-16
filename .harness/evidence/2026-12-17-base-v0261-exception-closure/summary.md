# Close Base v0.26.0 governance exceptions and publish pantheon-base-v0.26.1 (published)

Date: 2026-12-17
Repository: `pantheon-base`
Task: `2026-12-17-base-v0261-exception-closure`
Candidate branch: `fix/base-v0261-governance-exception-closure` merged into main as `bb295111d4b20337fbd1b4d4376b6f95978bb8a8` (previous main `77991124d723fa30ddaf4f8d4c7b4abf43425a80`, v0.26.0 closure)

## Published Release Binding

- Version: `pantheon-base-v0.26.1` (`VERSION` = `0.26.1`)
- Governance fix PR: #578 merged into `main` as commit `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`
- Annotated tag: `pantheon-base-v0.26.1`, tag object `cb225c293ec768419810f5799e33a26489107feb` (peeled target commit `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`)
- GitHub Release: `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.1`
- Published assets (4 total; GitHub Release view + matching sidecars):
  - `foundation-release-pantheon-base-v0.26.1.tgz` — 49,682,078 bytes, SHA-256 `8d9184e297269bdd08ab19659f73b52f0477132ec150a353dc4eb2f7046a219a` (sidecar matches)
  - `repo.tar` — 82,462,720 bytes, SHA-256 `57445ed1f6f2f1ef459179a508b437ffcb011a71e42f741ccf58820d4b6538cb` (sidecar matches)
- Release Gate run: `49910510980` on exact main commit `bb295111...` — success (including `Release Gate Summary`)
- Full Smoke Suite run: `49910511223` — success
- Foundation Release Cut run: `49914846738` — success
- SonarCloud main analysis: `09e4f690-2971-446d-9d99-29735208a9dc`, revision `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`, Quality Gate `OK`, unresolved issues `0`
- PR #578 required checks green after transient Docker Hub `429 Too Many Requests` on initial Backend/Unit jobs were rerun and passed.

## Scope Delivered

- Closed all 36 historical status-color contrast advisories recorded by v0.26.0 governance:
  - Light semantic status foregrounds now map to accessible primitives: `green-700` `#007a1d`, `orange-700` `#a85200`, `red-700` `#cf1414`, `info-700` `#0566d6`.
  - Dark semantic status foregrounds map to `green-400` `#12be3b`, `orange-500` `#ff7d00`, `red-400` `#ff6b6b`, `info-400` `#5aa6ff`.
  - Soft background tokens keep their Light/Dark hue semantics; `tokens.generated.css` regenerated.
  - Measured WCAG AA ratios with alpha-composited soft backgrounds: Light panel statuses 5.42–5.58:1, soft-bg texts 4.76–4.87:1; Dark panel 6.04–6.75:1, soft-bg texts 4.77–4.96:1.
- `check-contrast.mjs` now hard-blocks all 15 pairs × 4 brand themes × Light/Dark (120 checks); advisory path removed; zero warnings output and any failure exits 1.
- `frontend/tests/unit/core/theme/tokens.test.ts` asserts accessible status primitive mappings (7/7 PASS).
- Refreshed the four `theme-baseline` login snapshots (`login-theme-{indigo,emerald,violet,slate}-win32.png`) against the current login UI; Playwright update 4/4 PASS and verification without update 4/4 PASS.
- Updated `docs/architecture/ui-accessibility.md` and `docs/architecture/design-token-governance.md` to hard-blocking no-advisory governance.
- Prepared and published `VERSION=0.26.1`, `CHANGELOG.md` v0.26.1 entry, `docs/release-notes/RELEASE_NOTES_v0.26.1.md`, bilingual release-note indexes, README/docs published wording and cut notes under `.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/`.
- Updated final governance reports under `docs/reports/frontend-directory-governance/` with v0.26.1 closure addenda (no historical text erased), `.harness/STATUS.md` and `.harness/TASK_INDEX.md`.
- No backend/API/permission/menu/audit/i18n/theme-runtime changes.

## Verification Recorded

- Frontend: `tokens:check` PASS; `check:contrast` 120 hard checks / 0 advisory PASS; strict `check:design-tokens` PASS; `check:frontend-architecture` PASS (673 files / 306 TS/TSX); token unit test 7/7 PASS; `type-check` PASS; `lint` PASS; `build` (full prebuild + Vite) PASS.
- Playwright `theme-baseline`: update snapshots 4 passed, verify without update 4 passed.
- Root: `check:docs-frontmatter`, `check:harness-docs` (0 findings), `check:harness-inventory` (0 findings), `check:harness-encoding` (0 findings across 3909 files), `test:foundation-release` (126 pass / 3 Windows leaf-symlink skipped / 0 fail), `check:structure`, `check:task-packet`, `check:evidence`, `check:review --strict`, `git diff --check` verified for the published tree.
- Method consumption verified (`--allow-descendant`, method 1.5.0, 7 policies, entrypoints `AGENTS.md`, `AGENTS.en.md`, `CLAUDE.md`).
- Publication: exact-commit Release Gate success, Full Smoke success, Foundation Release Cut success, four checksum-valid assets, SonarCloud main Quality Gate `OK` / unresolved `0`.
- Downstream Ops consumption: task `2026-12-17-ops-v0261-exception-closure-and-consume` (PR #280 merged as `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`) locked official `pantheon-base-v0.26.1` (`VERSION=0.26.1`, base commit `bb295111...`), preserved 10 allowed-drift overlay files, rebuilt clean overlay (5608 owned / 62 generated), added five-locale `common.copy` in tracked `v12locales/*.json` sources and regenerated fallbacks, removed stale local DB `system_menu` row id `349` (`/business/k8s/pod`) leftover from unmerged branch `codex/o06-k8s-workload`, and verified: `check:contrast` 120 hard PASS / 0 advisory, `tokens:check`, strict `check:design-tokens`, architecture 905 files / 451 TS/TSX, ui-contract 0/535, type-check/lint/build, 78 files / 538 unit tests, K8s smoke 20/20, shared drift live+clean 959/949/10/459/36, overlay 54 & tests 61/61, inheritance 0 findings, shared-design-contract 764/190 & tests 4/4, structure 7245/0, encoding 5733/0, docs frontmatter 602, MinGW CGO `go test -race ./...` exit 0. Full Ops evidence is in `pantheon-ops/.harness/evidence/2026-12-17-ops-v0261-exception-closure-and-consume/`.

## Closed Exceptions

- The 36 historical status-color contrast advisories are closed by accessible semantic color mapping and the hard-blocking 120-check contrast gate; no advisory or waiver remains.
- The stale 2026-09-24 `theme-baseline` login snapshots are closed by intentional refresh for the current login UI and verify 4/4.
- Ops `common.copy` missing key and raw `operations.k8s.pod.menu` K8s smoke failures are closed; K8s smoke passes 20/20 and no dead route/seed was introduced.
- Remaining non-blocking notes are environmental only: Ops local DB has no real K8s/ArgoCD/Observability data sources (stable route mock documented in prior UI regression manifest), local Docker daemon unavailable in this cycle (Windows services + MinGW CGO `-race` and CI containerized tests used), and non-required external `Automate Solo PR` workflow lacks `RELEASE_GATE_TOKEN` (required checks unaffected).
