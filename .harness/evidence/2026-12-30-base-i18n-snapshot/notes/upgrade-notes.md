# Upgrade Notes

- Fetch pantheon-base-v0.26.11 with npm run fetch:base-release -- --release pantheon-base-v0.26.11 and rebuild with npm run rebuild:from-base.
- After injecting locale resources, run npm --prefix frontend run export:i18n-builtin-snapshot before compiling the server. Run npm --prefix frontend run check:i18n-snapshot.
- No schema migration. Existing database translations retain priority.
