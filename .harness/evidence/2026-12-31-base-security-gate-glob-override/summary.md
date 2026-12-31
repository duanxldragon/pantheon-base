# Verification summary

## Problem

OSV published three new advisories against `glob@14.0.6`, which is pinned by the frontend override in `pantheon-base` and inherited by `pantheon-ops`:

- GHSA-c2rc-mfgr-7g6v (fixed in 14.0.9 / 15.0.3)
- GHSA-hp5p-9wvv-f553 (fixed in 14.0.8 / 15.0.1)
- GHSA-ph72-6qx5-m2gq (fixed in 15.0.5)

## Change

- `frontend/package.json`: raise overrides to `glob@>=13.0.5: 15.0.20` and `minimatch@>=7.0.0: 11.0.31` (`glob 15` requires `minimatch ^11.0.31`).
- `frontend/package-lock.json`: regenerated with npm; resolves to `glob 15.0.20`, `minimatch 11.0.31`, `path-scurry 4.1.8`.

## Checks

- `npm install --package-lock-only --ignore-scripts` updated the lockfile with only the expected packages.
- OSV API queries for `glob@15.0.20`, `minimatch@11.0.31` and `path-scurry@4.1.8` returned no advisories.
- GitHub required checks run on the PR.
