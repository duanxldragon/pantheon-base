# Upgrade to v0.22.0

Use `npm run fetch:base-release -- --release pantheon-base-v0.22.0` and rebuild the Ops overlay into an isolated directory. Verify the lock, overlay, shared drift, and IAM runtime behavior before activating the rebuilt tree.

The role list adds an optional numeric `memberCount` field. Existing database schemas and permission codes apply. For rollback, fetch and rebuild the previous `pantheon-base-v0.21.2` Foundation with the same business overlay, then verify the restored lock and runtime.
