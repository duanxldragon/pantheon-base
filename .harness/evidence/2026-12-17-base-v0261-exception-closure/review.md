# Review: 2026-12-17-base-v0261-exception-closure

Independent read-only review by a dedicated reviewer subagent (`ses_d7f56fd11ffeRigNv7FlMaTJVw`) of `pantheon-base` branch `fix/base-v0261-governance-exception-closure` over `main` `77991124d723fa30ddaf4f8d4c7b4abf43425a80` (v0.26.0 release closure). Scope: accessible status color mapping, hard-blocking contrast gate, refreshed theme-baseline snapshots, v0.26.1 release materials, documentation consistency and secret hygiene.

## Findings & Resolutions

### P0 / P1

- None.

### P2

1. **Resolved — active `design-token-governance.md` still documented the contrast advisory exception.** Updated the Contrast Check row and bullets to state all 15 pairs × 4 brand themes × Light/Dark are hard blocking with no advisory/waiver list, recorded the accessible Light/Dark status primitive mapping and measured AA ratios (Light panel 5.42–5.58:1 / soft 4.76–4.87:1; Dark panel 6.04–6.75:1 / soft 4.77–4.96:1), referenced `docs/architecture/ui-accessibility.md`, and refreshed `updated_at` to 2026-12-17.
2. **Resolved — closure command was recorded passed before `review.md` existed.** Materialized this review; evidence/task checks were rerun after materialization and recorded as passed. Public release/asset/Run/Sonar proof remains explicitly pending in `summary.md`/`commands.json` until execution.

### Nits

3. **Resolved — release notes wording.** Corrected `RELEASE_NOTES_v0.26.1.md` and cut `notes/release-notes.md` wording to “recorded by the v0.26.0 governance release”.
4. **Historical report/doc addenda tracked for post-publication closure.** Old v0.26.0 final reports and inventory docs retain v0.26.0 advisory statements as historical records; post-publication closure PR adds resolution/release facts, README/STATUS updates and task/report links.

## Verified

- Contrast gate: `check-contrast.mjs` has no advisory branch and all 15 pairs × 4 brand themes × Light/Dark (120 checks) are hard blocking; missing/non-color tokens fail; actual run 120 PASS / 0 advisory. Alpha-composited ratios match docs.
- Tokens/tests: `tokens:check` in sync; only additive accessible primitives and status foreground mappings changed in `primitive/color.ts`, `semantic/light.ts`, `semantic/dark.ts`, `tokens.generated.css`; strict design-token ratchet PASS; architecture gate PASS (673 files / 306 TS/TSX); token unit test 7/7 (includes all 8 accessible status mappings); type-check/lint/build (full prebuild gates + Vite) PASS.
- Snapshots: four `login-theme-*-win32.png` refreshed intentionally to current login UI; Playwright update 4/4 and verification without update 4/4; indigo snapshot visually matches current `Login.tsx`.
- Release prep: `VERSION=0.26.1`, CHANGELOG v0.26.1 entry, `RELEASE_NOTES_v0.26.1.md`, bilingual release-note indexes, README/docs pre-publication wording and cut notes consistent/truthful; latest published remains v0.26.0 until cut. No v0.26.0 assets/history edited; no secrets; no backend/API/permission/menu/audit/i18n/theme-runtime changes.
- Root checks: docs frontmatter, doc links, inventory, encoding, structure, task packet, evidence, review and foundation-release tests verified.

## Verdict

**Approved with documented P2 follow-up.** Code/gate/snapshot/release prep are sound; P2 documentation/materialization issues are resolved. Publication closure (Base PR merge, Release Gate Summary success, annotated tag `pantheon-base-v0.26.1`, Foundation Release Cut four checksum-valid assets, SonarCloud main QG OK / unresolved 0) and post-publication report/README/STATUS closure must be executed and recorded before final task closure; this review does not claim publication complete.

## Post-Publication Closure Addendum

Publication executed and verified after the pre-publication approval:

- Governance fix PR #578 merged to `main` as `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`; required checks green (initial Docker Hub `429 Too Many Requests` on Backend/Unit jobs were rerun to success).
- `Release Gate` run `49910510980` and Full Smoke Suite run `49910511223` succeeded on the exact merged commit.
- Annotated tag `pantheon-base-v0.26.1` points to the release commit (tag object `cb225c293ec768419810f5799e33a26489107feb`).
- Foundation Release Cut run `49914846738` published four checksum-valid assets on GitHub Release `pantheon-base-v0.26.1`: bundle SHA-256 `8d9184e297269bdd08ab19659f73b52f0477132ec150a353dc4eb2f7046a219a`, `repo.tar` SHA-256 `57445ed1f6f2f1ef459179a508b437ffcb011a71e42f741ccf58820d4b6538cb`, each with matching sidecar.
- SonarCloud main analysis `09e4f690-2971-446d-9d99-29735208a9dc` at revision `bb295111...` reports Quality Gate `OK` / unresolved `0`.
- Downstream Ops consumption: task `2026-12-17-ops-v0261-exception-closure-and-consume` (PR #280 merged as `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`) locked official v0.26.1 (`VERSION=0.26.1`, base commit `bb295111...`), added five-locale `common.copy` in tracked `v12locales/*.json` sources and regenerated fallbacks, removed stale local DB `system_menu` row id `349` (`/business/k8s/pod`) leftover from unmerged branch `codex/o06-k8s-workload`, and passed K8s smoke 20/20 plus all Ops frontend/backend/shared/overlay/inheritance gates (contrast 120 hard PASS / 0 advisory).
- Closure evidence (`summary.md`, `commands.json`, release task manifest status and final reports under `docs/reports/frontend-directory-governance/`, README/STATUS/TASK_INDEX) is updated from pending to executed; both retained v0.26.0 exceptions (36 contrast advisories and stale `theme-baseline` snapshots) are closed with no advisory left.

## Machine Readable

```json
{
  "taskId": "2026-12-17-base-v0261-exception-closure",
  "reviewer": "independent-read-only-reviewer-subagent (ses_d7f56fd11ffeRigNv7FlMaTJVw)",
  "verdict": "approved with documented P2 follow-up",
  "tier": "L2",
  "reviewType": "independent-read-only",
  "baseCommit": "77991124d723fa30ddaf4f8d4c7b4abf43425a80",
  "branch": "fix/base-v0261-governance-exception-closure",
  "findings": [
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Updated active docs/architecture/design-token-governance.md to hard-blocking 15-pair contrast/no advisory and accessible status mappings with measured ratios; removed stale exception section"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Materialized review.md and reran evidence/review/task packet checks; publication closure facts remain explicitly pending until cut"
    },
    {
      "severity": "Nit",
      "status": "resolved",
      "summary": "Corrected release notes wording in RELEASE_NOTES_v0.26.1.md and cut notes"
    },
    {
      "severity": "Nit",
      "status": "resolved",
      "summary": "Added v0.26.1 closure addenda to all six final reports, README/docs/STATUS/TASK_INDEX and evidence; historical v0.26.0 statements preserved as historical records with resolution facts appended"
    }
  ],
  "verified": {
    "contrastHardChecks": 120,
    "contrastAdvisories": 0,
    "lightPanelRatios": "5.42-5.58",
    "lightSoftBgRatios": "4.76-4.87",
    "darkPanelRatios": "6.04-6.75",
    "darkSoftBgRatios": "4.77-4.96",
    "themeBaselineSnapshotsUpdated": 4,
    "themeBaselinePass": "4/4",
    "tokenUnitTests": 7,
    "noRuntimeContractChanges": true,
    "secretsFound": false
  },
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-17-base-v0261-exception-closure/manifest.json",
    "taskDoc": "docs/harness/tasks/2026-12-17-base-v0261-exception-closure.task.md",
    "evidence": ".harness/evidence/2026-12-17-base-v0261-exception-closure/commands.json",
    "reviewFile": ".harness/evidence/2026-12-17-base-v0261-exception-closure/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/architecture/ui-accessibility.md",
      "docs/designs/FOUNDATION_RELEASE_MODEL.md"
    ]
  }
}
```
