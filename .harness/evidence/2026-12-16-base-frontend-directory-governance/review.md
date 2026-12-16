# Review: 2026-12-16-base-frontend-directory-governance

Independent read-only review by a dedicated reviewer subagent (`ses_d809c3d7cffenI8V02mrSkezmW`) across `pantheon-base` branch `feat/frontend-directory-governance` over main `cc1b1540` (v0.25.0). Scope: Base PR-0 audit/mapping docs, PR-1 directory convergence (`design-system` → `core/theme`), PR-2 strict token/architecture gates, governance/AI docs, legacy token inventory and rendered visual evidence, plus pre-publication v0.26.0 release materials.

## Findings & Resolutions

### P0 / P1

- None. No blocking defects found.

### P2 (all resolved before approval)

1. **Evidence baseline wording and `graph-stage.css` change omitted.** Resolved: `summary.md`/`commands.json` now record pre-migration 133 names/1572 uses → current 131/1570 after the authorized `--graph-stage-height`/`--graph-node-width` → `--ds-graph-stage-height`/`--ds-graph-node-width` canonical rename (same computed defaults); upgrade notes/consumer impact document the consumer override rename.
2. **Non-standard spacing multiplicity false negative + hard-coded expiry refresh.** Resolved: `check-design-tokens.mjs` ratchets spacing by declaration-content occurrence count (a third identical baseline entry fails), supports explicit validated `--expires-at YYYY-MM-DD` on `--write-baseline`, and compares expiry through end-of-day UTC.
3. **Strict gate output/color-detection edge cases.** Resolved: hard integrity errors now carry `file:line [type] content — Fix`; hex + numeric `rgb()/rgba()/hsl()/hsla()` literals are ratcheted in CSS and module code (baseline regenerated to 3 CSS files / 27 hits; 1 module hit; 10 spacing entries); CSS named-color literal limits are explicitly documented.
4. **Architecture gate coverage/doc boundary clarity.** Resolved: gate scans `frontend/config`, root `package.json`, and frontend/root config files; normalizes backslash/`@` paths; verifies tokens→utilities import order; only `src/core/theme/**` may declare canonical `--ds-*`/`--p-*` tokens; allows only the sanctioned Ops overlay seam `core/router/businessOverlayComponentRegistry.ts`; docs state inherited Core→system/auth/platform/lowcode assembly coupling as an explicit exception.
5. **Bilingual/fixture documentation nits.** Resolved: `AGENTS.en.md` got the governance pointer; `visual/fixtures/manifest.json` indexes all 16 fixture PNGs; `compareTokenMap` safely handles legacy numeric baseline entries without per-file false excess.

### Post-Review SonarCloud Refactor

- PR #576 SonarCloud initially failed on PR new-code duplication 7.9% > 3% because moved `semantic/light.ts` and `semantic/dark.ts` shared the same structural layout. Resolved before merge by extracting the shared section layout to `frontend/src/core/theme/tokens/semantic/semanticMode.ts`; Light/Dark values, key order and generated CSS stayed byte-identical (`tokens:check`/type-check/lint/6 token tests/build passed), and reviewer re-check confirmed runtime objects equal to `cc1b1540` with duplication 0.0%. Non-blocking P3 note: helper widens leaf literal types to `string`; no in-repo caller depends on narrower literal types, so left as documented.

### Nits

- Initial mid-review fixes (U+000C form-feed characters in release notes/notes, `consumer-impact.md` wrong `frontend/index.css` path, extra blank line in `VERSION`, 560→561 docs count) were corrected during review; final re-check confirmed no control chars, clean `git diff --check`, and exact current counts.

## Verified

- Token/directory integrity: 19 legacy files moved/renamed under `frontend/src/core/theme`; `utilities.css`, `index.ts`, `tokenSource.ts` byte-identical; `tokens.generated.css` differs only in source-path comment; token values/theme runtime/public component APIs/backend/API/permissions/menu/i18n unchanged apart from authorized `graph-stage.css` variable rename; old directory removed; no active old-path refs remain outside architecture gate rule strings and historical audit/release docs.
- Gates: `tokens:check` PASS; strict `check:design-tokens` PASS (131 legacy names/1570 uses; 3 CSS files/27 hardcoded hits; 1 module; 10 spacing; expiry 2027-03-31); `check:frontend-architecture` PASS 672 files/305 TS/TSX; `check:contrast` PASS hard AA pairs with 36 documented advisory warnings matching `docs/architecture/ui-accessibility.md`; `check:ui-contract` 337/0; root structure/docs/frontmatter/encoding/inventory/ui-tokens/checker-wiring pass; frontend build (prebuild gates + Vite), type-check, lint, token unit tests 6/6 and foundation-release tests 126 pass/3 skipped/0 fail pass.
- Gate wiring: `frontend/package.json` prebuild runs tokens:check → strict design-token gate → architecture gate → contrast; CI `Quality Gates → Frontend Contract` runs `npm run build`; Foundation manifest/ownership includes `frontend/config/design-token-baseline.json` and `frontend/scripts/check-frontend-architecture.mjs` and tests/fixtures updated; negative probes confirmed new violations are blocked with actionable `file:line [type] content — Fix`.
- Docs/AI/evidence: architecture docs and inventory complete (131 mappings with canonical targets verified in generated CSS); AI rules cover task-book §7.6 items; `AGENTS`/`CLAUDE` pointers present; 32 fresh screenshots + manifest (0 overflow, 0 page/console errors) and 16 fixture screenshots/manifest present; stale `theme-baseline` snapshots explained by 2026-09-24 baseline vs 2026-10-26 UI copy change and intentionally not updated; no secrets/credentials in changed files.
- Release prep: `VERSION=0.26.0`, CHANGELOG v0.26.0 entry, release-note indexes, `RELEASE_NOTES_v0.26.0.md`, README/docs pre-publication wording (latest published remains v0.25.0) and cut notes are consistent; publication/tag/assets and Ops consumption remain pending and are tracked separately.

## Verdict

Approved. All P0/P1/P2 findings from the initial review were fixed and verified in the final read-only re-check; remaining items are procedural publication/CI/Ops-consumption steps tracked by task `2026-12-16-base-v0260-release` and downstream Ops tasks.

## Machine Readable

```json
{
  "taskId": "2026-12-16-base-frontend-directory-governance",
  "reviewer": "independent read-only reviewer subagent (ses_d809c3d7cffenI8V02mrSkezmW)",
  "verdict": "approved",
  "scope": "Read-only review of pantheon-base branch feat/frontend-directory-governance over cc1b1540: PR-0 audit/mapping docs, PR-1 design-system -> core/theme directory convergence, PR-2 strict design-token ratchet/architecture gates/docs/AI rules, rendered visual evidence, and pre-publication v0.26.0 release materials.",
  "findings": [
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Evidence baseline wording and authorized graph-stage.css variable rename recorded; consumer override rename documented"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Non-standard spacing ratchet now count/multiplicity-based; expiry supports validated --expires-at and end-of-day UTC"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Hard integrity errors include file:line/type/fix; hardcoded color detection covers #hex and numeric rgb/rgba/hsl/hsla literals; baseline regenerated (3 CSS files/27 hits)"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Architecture gate scans config/root files, checks import order and canonical token declaration locations, allows sanctioned Ops overlay registry seam; docs record inherited Core coupling exception"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "AGENTS.en.md governance pointer and visual/fixtures/manifest.json added; compareTokenMap numeric baseline fallback hardened"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "SonarCloud PR new-code duplication 7.9% from moved light/dark semantic tables resolved via shared semanticMode.ts layout; generated CSS and value/key order byte-identical; reviewer re-check approved"
    },
    {
      "severity": "Nit",
      "status": "resolved",
      "summary": "Release notes control chars, consumer-impact path, VERSION blank line and docs count corrected"
    }
  ],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-16-base-frontend-directory-governance/manifest.json",
    "taskDoc": "docs/harness/tasks/2026-12-16-base-frontend-directory-governance.task.md",
    "evidence": ".harness/evidence/2026-12-16-base-frontend-directory-governance/commands.json",
    "reviewFile": ".harness/evidence/2026-12-16-base-frontend-directory-governance/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/contracts/PLATFORM_CONTRACT.md",
      "docs/architecture/frontend-directory-governance/migration-mapping.md"
    ]
  }
}
```
