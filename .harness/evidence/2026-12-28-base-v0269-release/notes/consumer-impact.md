# Consumer Impact

- Installation docs and Kubernetes manifests now match the declared Go toolchain, VERSION image tag and required production environment keys; dependent overlays and shared frontend dependencies pick up post-v0.26.8 dependency bumps.
- No database migration, business API, permission, menu or audit contract changes. `pantheon-ops` must lock `pantheon-base-v0.26.9`, rebuild from the official asset and run its compatibility verification. Immutable earlier Base release assets remain unchanged.
