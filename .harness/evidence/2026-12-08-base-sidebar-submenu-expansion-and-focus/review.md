# Review: 2026-12-08-base-sidebar-submenu-expansion-and-focus

Independent findings-first L2 code review conducted by a dedicated read-only review agent (`research` subagent `9664d511-4e4a-400b-9166-362fcf657489`) across `pantheon-base/frontend/src/core/layout/*` and unit/browser verification artifacts, followed by remediation and re-review.

## Findings & Resolutions

| ID | Severity | Status | Summary |
| --- | --- | --- | --- |
| S2-REV-01 | P2 | closed | `findSelectedMenuPath` in `useLayoutMenu.tsx` returned `path` (truthy) on recursive misses, short-circuiting after the first SubMenu (`nodes[0]`) and missing `MenuNode.activeMenu` highlight and `aria-current="page"` on nodes in subsequent menu groups (`nodes[1..N]`). Fixed by extracting `findMatchedMenuPath(nodes, path): string \| undefined` (returning `undefined` on miss) and returning `findMatchedMenuPath(nodes, path) ?? path`, plus adding a dedicated unit test in `useLayoutMenu.test.tsx`. |

## Boundary & Contract Verification

- **Base-first Ownership**: Verified `0` hand-copied shared layout files in `pantheon-ops`, `pantheon-ops/foundation-release.lock.json` untouched, and `pantheon-base/frontend/src/modules/auth/login/*` untouched (`0` diff).
- **Interaction & Accessibility**: Verified mouse click and keyboard (`Enter`/`Space`/`ArrowRight`/`ArrowLeft`) expansion without double-toggle snap-shut, direct child & routable-parent landing auto-expand and single active highlight (`aria-current="page"` + `.app-shell__submenu--self-selected`), single authorized visible child fallback (`isPathAccessible`), 0-visible-child presentation (routable `C` degrades to leaf without chevron; empty `M` directory hidden), and single history entry push per leaf click.

## Verdict

Approved after remediation and re-review; manifest remains `in-progress` pending maintainer final acceptance and official `pantheon-base-v0.21.0` Foundation Release consumption in `pantheon-ops`.

## Machine Readable

```json
{
  "taskId": "2026-12-08-base-sidebar-submenu-expansion-and-focus",
  "reviewer": "independent research subagent (9664d511-4e4a-400b-9166-362fcf657489)",
  "verdict": "approved",
  "decision": "approved",
  "scope": "Shared sidebar mouse/keyboard expansion, direct-landing auto-expand and highlight on routable and directory parents, single authorized child fallback, zero-visible-child presentation, and duplicate leaf history push prevention.",
  "taskManifest": ".harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json",
  "evidenceDir": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/",
  "summaryFile": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/summary.md",
  "reviewFile": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/review.md",
  "changeRef": "none",
  "planRefs": [],
  "findings": [
    {
      "id": "S2-REV-01",
      "severity": "P2",
      "status": "closed",
      "summary": "Extracted findMatchedMenuPath returning undefined on miss so MenuNode.activeMenu matches beyond the first submenu group resolve selectedMenuPath and aria-current='page' accurately."
    }
  ],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json",
    "taskPacket": "docs/harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus.task.md",
    "evidence": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/commands.json",
    "evidenceDir": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/",
    "summaryFile": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/summary.md",
    "reviewFile": ".harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/review.md",
    "changeRef": "none",
    "planRefs": []
  }
}
```
