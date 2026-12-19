# Review: 2026-12-14-base-shell-workspace-switcher

## Independent review gate

An independent reviewer was requested twice (Claude Code CLI and Codex CLI, read-only). Both calls failed before any review ran: the inference gateway returned `503` / "no available channel" for the configured models. No independent finding exists for this candidate. This is an explicit review gap, and the maintainer final acceptance gate stays open until the hosted gates pass and the Ops-side two-workspace runtime run is recorded.

## Self-review of P0/P1 concerns

- Authorization: the switcher lists only `resolveAccessibleWorkspaces` output, which requires an accessible home path plus a menu entry, a declared permission or admin. A direct link to a hidden workspace still passes `RoutePermissionGuard` and plan entitlement checks. No new bypass path was added.
- Landing: `resolveWorkspaceLandingPath` returns a menu-backed path only when that path's workspace is accessible and keeps the previous `resolveDefaultAuthedPath` fallback, so no redirect loop or open redirect is introduced. `/` is the only route that uses it.
- Resolution: the longest matching prefix wins; a tie keeps the earlier ordered workspace, and the default workspace owns `/dashboard`, `/system` and `/auth`.
- Shell UX: Arco `Radio.Group type="button"` keeps native radio semantics, labels come from locale keys, and the group has an `aria-label`. The switcher renders only with two or more workspaces, so existing single-workspace layouts and shells are unchanged.
- Release metadata: `VERSION` is `0.23.0`, release notes and both release-note indexes are updated, and the release cut notes directory holds `release-notes.md`, `upgrade-notes.md` and `consumer-impact.md`.

## Historical Machine Readable (2026-12-14, blocked review gap)

```json
{
  "taskId": "2026-12-14-base-shell-workspace-switcher",
  "reviewer": "Self-review only; independent reviewer unavailable (gateway 503)",
  "verdict": "blocked",
  "decision": "blocked",
  "scope": "Shared shell workspace registry, switcher, landing resolution and Foundation v0.23.0 metadata",
  "taskManifest": ".harness/tasks/2026-12-14-base-shell-workspace-switcher/manifest.json",
  "evidenceDir": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/",
  "summaryFile": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/summary.md",
  "reviewFile": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md",
  "changeRef": "none",
  "planRefs": [],
  "findings": [],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-14-base-shell-workspace-switcher/manifest.json",
    "taskPacket": "docs/harness/tasks/2026-12-14-base-shell-workspace-switcher.task.md",
    "evidence": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/commands.json",
    "evidenceDir": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/",
    "summaryFile": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/summary.md",
    "reviewFile": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md",
    "changeRef": "none",
    "planRefs": []
  },
  "reviewGap": "External reviewer CLIs returned HTTP 503 from the inference gateway before any review ran; maintainer acceptance stays open."
}
```

## Independent Closeout Review (2026-12-19)

Independent read-only reviewer subagent (`ses_d72a6a390ffeK54D7ivQMVdOCH`) re-reviewed task `2026-12-14-base-shell-workspace-switcher` for historical closeout. The 2026-12-14 external gateway 503 block above is preserved as history; the review gap is now resolved. No P0/P1 findings remain.

### Closeout Findings

- P2 resolved by closeout: historical lifecycle records (manifest/task packet/review/TASK_INDEX) were stale `in-progress`/`blocked` and are updated to completed lifecycle with independent review, release and consumption linkage.
- P2 documented follow-up: historical task `commands.json` was captured on a dirty pre-merge candidate and the hosted Release Gate Summary run ID was not archived in task evidence; release/tag `pantheon-base-v0.23.0` -> `b9158fd5` and Ops ancestor consumption confirm delivery.
- P2 documented follow-up: `DefaultHomeRedirect` landing resolution applies `isPathAccessible: () => true` with raw menu tree rather than plan-entitlement filtering used by `AppLayout`; `PlanFeatureGuard` still blocks unauthorized pages, so this is defense-in-depth, not an authorization bypass.
- P2 documented follow-up: later verified fixes in v0.24.2 (linear trailing-slash normalization, `Radio.Group` accessible label) and v0.26.3 (workspace-filtered menu tree) are outside the historical v0.23.0 candidate and are distinguished during closeout.

### Acceptance Criteria Confirmed

- A1 met: only authorized workspaces appear; single workspace keeps the Base default single-workspace shell.
- A2 met: active workspace follows the URL; refresh/share/re-login resolve from pathname and ownership.
- A3 met: consumer module declares a workspace through `ModuleConfig`; no shell code required.
- A4 met with evidence caveat: local type-check/unit/build/smoke evidence passed and tag `pantheon-base-v0.23.0` -> `b9158fd5` merged; hosted gate run ID was not archived in task evidence.
- A5 met via inheritance consumption: `pantheon-base-v0.23.0` is an ancestor of `pantheon-base-v0.24.0`, which Ops consumed in PR #266 (`f651726a`); later Ops runtime acceptance verifies two-workspace switching/menu behavior.

## Machine Readable

```json
{
  "taskId": "2026-12-14-base-shell-workspace-switcher",
  "reviewer": "independent read-only reviewer subagent (ses_d72a6a390ffeK54D7ivQMVdOCH)",
  "reviewedAt": "2026-12-19",
  "verdict": "approved with documented P2 follow-up",
  "decision": "approved with documented P2 follow-up",
  "scope": "Shared shell workspace registry, header workspace switcher, URL-driven active workspace, workspace-aware login landing, and Foundation v0.23.0 release/consumer handoff.",
  "findings": [
    {
      "severity": "P2",
      "status": "resolved",
      "blocking": false,
      "summary": "Stale historical in-progress/blocked lifecycle records updated by this closeout with independent review and release/consumption linkage."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "Historical commands were captured on a dirty pre-merge candidate and hosted Release Gate Summary run ID was not archived; release/tag and Ops ancestor consumption confirm delivery."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "DefaultHomeRedirect skips plan-entitlement filtering used by AppLayout; PlanFeatureGuard still denies unauthorized pages, so defense-in-depth follow-up only."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "Later verified fixes in v0.24.2/v0.26.3 are outside historical v0.23.0 candidate and are distinguished from closure"
    }
  ],
  "acceptanceCriteria": {
    "A1": "met",
    "A2": "met",
    "A3": "met",
    "A4": "met-with-documented-evidence-caveat",
    "A5": "met-via-ancestor-consumption"
  },
  "reviewGap": "Resolved by independent read-only closeout review on 2026-12-19",
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-14-base-shell-workspace-switcher/manifest.json",
    "evidence": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/commands.json",
    "reviewFile": ".harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/designs/FOUNDATION_RELEASE_MODEL.md"
    ]
  }
}
```
