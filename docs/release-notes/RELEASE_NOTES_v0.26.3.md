# Pantheon Base v0.26.3

Pantheon Base v0.26.3 is the security, shell-layout and upload-hardening patch release.

- Harden shared file upload: S3 file URLs always route through the platform download proxy; unreadable upload config and non-positive size limits fail closed; max file size is enforced before reading the request body; local writes use atomic temp-file rename and block symlink escapes; uploaded bytes are checked against extension signatures for all allowed file types; the global 10MB body limit exempts only the upload endpoint while the handler enforces the configured limit.
- Filter shell workspace menus by the active workspace, including refresh, shared links and login landing.
- Sync CodeQL PR delta gate, baseline refresh, trusted Base dependency gate and merge-queue compatible required checks, with security acceptance records.
- Add BASE/TENANT/UPLOAD/LOWCODE implementation reports and the Foundation freeze assessment. Remaining validation items (real S3-compatible end-to-end checks, browser upload UI acceptance and final freeze sign-off) remain listed in `docs/releases/FOUNDATION_FREEZE_REPORT.md` and are not claimed as passed by this patch release.
- No business API, database migration, permission, menu, audit or i18n contract changes. Consumers must lock and rebuild v0.26.3 through official Foundation assets.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-18-base-v0263-upload-and-shell-hardening/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-18-base-v0263-upload-and-shell-hardening/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-18-base-v0263-upload-and-shell-hardening/notes/consumer-impact.md).
