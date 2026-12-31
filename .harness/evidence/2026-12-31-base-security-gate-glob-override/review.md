# Review

- Scope: frontend dependency overrides and lockfile only; no backend or system domain source changes.
- Compatibility: `glob` is a dev-only transitive dependency of `nyc`, `rimraf` and `test-exclude`; `require('glob')` still exposes the CommonJS entry point.
- Base-first: this is the shared source fix; `pantheon-ops` applies the same pin so its `main` Security Gates pass before the next foundation release.
- Residual risk: `glob 15` is a major bump of a dev tool; frontend build, unit tests and smoke checks on the PR validate it.
