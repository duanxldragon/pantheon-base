# Publish pantheon-base-v0.26.0 (published)

Date: 2026-12-16 (publication executed 2026-12-17)
Repository: `pantheon-base`
Task: `2026-12-16-base-v0260-release`
Candidate branch: `feat/frontend-directory-governance` merged into main as `0845e088589d51a555055302480b9f8f1e220be8` (previous main `cc1b1540`, v0.25.0)

## Published Release Binding

- Version: `pantheon-base-v0.26.0` (`VERSION` = `0.26.0`)
- Governance PR: #576 merged into `main` as commit `0845e088589d51a555055302480b9f8f1e220be8`
- Annotated tag: `pantheon-base-v0.26.0`, tag object `821bc6f09afcac8b5fadcaebf3d75dbc9ea6e044` (peeled target commit `0845e088589d51a555055302480b9f8f1e220be8`)
- GitHub Release: `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.0`
- Published assets (4 total; GitHub Release view + sidecars):
  - `foundation-release-pantheon-base-v0.26.0.tgz` — 49,654,514 bytes, SHA-256 `df6c407ca901dc7ef7c809ab1823f2d8031daaefe8a01996649a2d4fcdcbfca8` (sidecar `foundation-release-pantheon-base-v0.26.0.tgz.sha256` matches)
  - `repo.tar` — 82,339,840 bytes, SHA-256 `560b24bbd142be377e9a64a1db4ad6ecd97bf2269516768e3b754733ec2466d2` (sidecar `repo.tar.sha256` matches)
- Release Gate: `Release Gate` run `49838823273` on exact main commit `0845e088...` — success
- Full Smoke Suite: run `49838823339` — success
- Foundation Release Cut: run `49843636146` — success
- SonarCloud main analysis: `dde4e16a-d377-4781-b440-4ca7f049b0c7`, revision `0845e088589d51a555055302480b9f8f1e220be8`, Quality Gate `OK`, unresolved issues `0`
- PR checks on #576: Frontend Contract, Quality Gates, Security, Unit Tests, CI Summary green; SonarCloud PR scan 0 issues / 0 duplication after `semanticMode.ts` shared layout refinement.

## Scope Delivered

- `VERSION` advanced from `0.25.0` to `0.26.0`.
- `CHANGELOG.md`, `docs/release-notes/RELEASE_NOTES_v0.26.0.md`, bilingual release-note indexes and cut notes published for directory convergence, strict token/architecture gates, shared ownership and unchanged contracts.
- `frontend/src/design-system/{tokens,utilities.css,index.ts}` moved to `frontend/src/core/theme/`; old directory removed; generated CSS/utilities/tokenSource/index byte-equivalent to v0.25.0. Authorized `graph-stage.css` default variables renamed to canonical `--ds-graph-*`.
- Strict `check:design-tokens` ratchet (schema v2 per-file baseline, expiry 2027-03-31), `check:frontend-architecture`, updated `check:contrast`; both gates wired into frontend `prebuild` and CI `Frontend Contract`.
- Governance docs (`docs/architecture/frontend-directory-governance/*`, `docs/architecture/frontend-*.md`), `AGENTS.md`/`CLAUDE.md`/`AGENTS.en.md` AI constraints, `frontend/config/design-token-baseline.json` and `frontend/scripts/check-frontend-architecture.mjs` included in Foundation shared ownership.
- Final governance/release delivery reports recorded under `docs/reports/frontend-directory-governance/`.

## Verification Recorded

- Pre-publication: `check:docs-frontmatter` (561 docs), `check:structure` (0 findings), `check:harness-encoding`/`check:harness-inventory`/`check:harness-docs` (0 findings), `check:task-packet`, `test:foundation-release` (126 pass / 3 Windows leaf-symlink skipped / 0 fail), `git diff --check` clean.
- Governance task evidence: all Base gates green (token sync/strict ratchet/architecture/contrast/ui-contract/type-check/lint/build/unit), negative probes blocked as expected, 32 fresh rendered screenshots + manifest and 16 operational fixture screenshots.
- Publication: exact-commit Release Gate summary success, four checksum-verified assets, SonarCloud main Quality Gate `OK` / unresolved `0`.
- Downstream: `pantheon-ops` consumed v0.26.0 through official `fetch:base-release` + clean overlay rebuild (Ops PR #278 merged as `a0e6dceb4cb572a322909ce6950963f3b50b5e87`, required checks green, SonarCloud PR 0 issues / QG OK; only non-required `Automate Solo PR` external workflow failed due missing `RELEASE_GATE_TOKEN`); see Ops task `2026-12-17-ops-v0260-foundation-and-design-contract` and final acceptance report.

## Known Exceptions (Explicit, Not Masked)

- Inherited 2026-09-24 `theme-baseline` snapshots differ from 2026-10-26 login copy; not blindly updated.
- 36 historical status-color contrast advisory findings remain recorded with independent remediation deadline 2027-03-31.
- Docker daemon unavailable locally during this cycle; Windows local services and MinGW CGO race path used for verification.
