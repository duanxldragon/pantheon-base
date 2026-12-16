# Pantheon Base v0.26.1

Pantheon Base v0.26.1 closes the status-color contrast and stale-login-snapshot exceptions recorded by the v0.26.0 governance release.

- **Accessible status semantics**: Light status foregrounds now map to accessible primitives (`green-700` #007a1d, `orange-700` #a85200, `red-700` #cf1414, `info-700` #0566d6); Dark status foregrounds map to `green-400` #12be3b, `orange-500` #ff7d00, `red-400` #ff6b6b, `info-400` #5aa6ff. All 4 brand themes × Light/Dark status pairs pass WCAG AA (panel ≥3:1, soft-background text ≥4.5:1) with alpha-composited soft backgrounds.
- **Hard contrast gate**: `frontend/scripts/check-contrast.mjs` now treats all 15 pairs × 4 themes × Light/Dark (120 checks) as blocking; the former 36 advisory warnings are eliminated and can no longer be accepted as warnings.
- **Theme login baseline refreshed**: `frontend/tests/visual/theme-baseline.spec.ts-snapshots/login-theme-*-win32.png` were regenerated from the current login UI and pass the Playwright baseline comparison 4/4.
- **No backend, API, permission, menu, audit, i18n or theme-runtime behavior changes.** Consumers must consume v0.26.1 through Foundation assets, rebuild, and rerun contrast/token gates and rendered Light/Dark checks.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/consumer-impact.md).
