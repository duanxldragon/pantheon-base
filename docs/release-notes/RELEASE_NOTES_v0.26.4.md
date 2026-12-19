# Pantheon Base v0.26.4

Pantheon Base v0.26.4 is the upload Content-Type security hardening and Foundation final-closure patch release.

- Harden shared file upload Content-Type handling: upload object metadata and local/S3 download Content-Type headers use canonical server-side MIME types from the validated file extension; non-image downloads force attachment; hostile client multipart Content-Type and stored object metadata are ignored.
- Bind setting update audit payload to the tenant-scoped service in `UpdateSettingGroup`.
- Add real S3-compatible integration tests (RustFS 1.1.0) for upload, platform proxy download and cross-tenant denial, plus hostile/client Content-Type regression tests.
- Close Foundation final evidence: update the freeze report, split tenant contract §2.7, archive the independent tenant code/arch review, add browser Playwright smoke for upload config/runtime (2/2) and low-code generator wizard (5/5), and update upload/storage design docs.
- No business API, database migration, permission, menu, audit or i18n contract changes. Consumers must lock and rebuild v0.26.4 through official Foundation assets.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-19-base-v0264-patch-release/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-19-base-v0264-patch-release/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-19-base-v0264-patch-release/notes/consumer-impact.md).
