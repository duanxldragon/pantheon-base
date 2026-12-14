# Review: 2026-12-14-base-shell-workspace-switcher

## Independent review gate

An independent reviewer was requested twice (Claude Code CLI and Codex CLI, read-only). Both calls failed before any review ran: the inference gateway returned `503` / "no available channel" for the configured models. No independent finding exists for this candidate. This is an explicit review gap, and the maintainer final acceptance gate stays open until the hosted gates pass and the Ops-side two-workspace runtime run is recorded.

## Self-review of P0/P1 concerns

- Authorization: the switcher lists only `resolveAccessibleWorkspaces` output, which requires an accessible home path plus a menu entry, a declared permission or admin. A direct link to a hidden workspace still passes `RoutePermissionGuard` and plan entitlement checks. No new bypass path was added.
- Landing: `resolveWorkspaceLandingPath` returns a menu-backed path only when that path's workspace is accessible and keeps the previous `resolveDefaultAuthedPath` fallback, so no redirect loop or open redirect is introduced. `/` is the only route that uses it.
- Resolution: the longest matching prefix wins; a tie keeps the earlier ordered workspace, and the default workspace owns `/dashboard`, `/system` and `/auth`.
- Shell UX: Arco `Radio.Group type="button"` keeps native radio semantics, labels come from locale keys, and the group has an `aria-label`. The switcher renders only with two or more workspaces, so existing single-workspace layouts and shells are unchanged.
- Release metadata: `VERSION` is `0.23.0`, release notes and both release-note indexes are updated, and the release cut notes directory holds `release-notes.md`, `upgrade-notes.md` and `consumer-impact.md`.

## Machine Readable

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
