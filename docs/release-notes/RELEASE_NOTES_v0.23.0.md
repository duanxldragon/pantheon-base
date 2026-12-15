# Pantheon Base v0.23.0

- The shared shell can switch between authorized workspaces. A consumer module declares a workspace with a key, a label, a home path and the path prefixes it owns. The switcher appears only when two or more workspaces are authorized, so a single-workspace install keeps the current shell.
- The active workspace follows the URL. Refresh, shared links and re-login resolve the workspace from the path, and login lands in the authorized workspace that owns the reached menu entry.
- A workspace is hidden unless its home path is accessible and either in the authorized menu or covered by its declared permission. A direct link to a hidden workspace stays under the existing route permission guard.

Upgrade through the verified Foundation assets. See the [upgrade notes](../../.harness/evidence/2026-12-14-base-shell-workspace-switcher/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-14-base-shell-workspace-switcher/notes/consumer-impact.md).
