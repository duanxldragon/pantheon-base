# Upgrade notes — v0.23.0

- No database migration, permission code, menu seed or API change. The upgrade only adds the shell workspace registry, the header switcher and workspace-aware landing.
- A consumer that declares no workspace keeps the previous single-workspace shell. The switcher is hidden when only one workspace is authorized.
- A consumer workspace needs an authorized home route. Declare `workspace` in the consuming module and keep the home path inside that module's route list.
- The default system workspace still owns `/dashboard`, `/system` and `/auth`. A consumer path prefix that overlaps those paths is resolved by the longest prefix, so keep business prefixes distinct.
