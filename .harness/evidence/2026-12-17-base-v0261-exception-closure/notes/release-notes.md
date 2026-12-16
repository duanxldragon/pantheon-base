Pantheon Base v0.26.1 closes the status-color contrast and stale-login-snapshot exceptions recorded by the v0.26.0 governance release.

- Status semantic foregrounds map to WCAG-accessible primitives (Light green-700/orange-700/red-700/info-700; Dark green-400/orange-500/red-400/info-400), preserving Light/Dark and four-brand hue semantics while passing all 15 contrast pairs × 4 brands × Light/Dark with alpha-composited soft backgrounds.
- `check:contrast` now treats every pair as hard blocking; the former 36 advisory warnings are eliminated.
- The four `theme-baseline` login snapshots are refreshed to the current login UI and pass Playwright baseline verification 4/4; `docs/architecture/ui-accessibility.md` records the no-advisory gate.
- No backend, API, permission, menu, audit, i18n or theme-runtime behavior changes.
