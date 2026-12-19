---
title: Base shell workspace switcher and Foundation v0.23.0
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
---

# Task Packet: 2026-12-14-base-shell-workspace-switcher

## Goal

Let the shared shell switch between the authorized workspaces, keep the workspace in the URL, and publish the change as Foundation v0.23.0.

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform` for the shell, router and the platform governance home.
- Consumer modules for workspace declaration through `ModuleConfig`.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime
- Portable Failure Class: runtime-evidence-gap
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - runtime-quality
  - maintainability

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- Workspace registry, path ownership and authorized workspace visibility in the shared shell.
- Header workspace switcher, URL-driven active workspace and workspace-aware login landing.
- Foundation v0.23.0 release notes and consumer handoff.

### Out

- Consumer workbench pages, business menus and business permissions.
- Platform governance data changes; `/dashboard` keeps its existing aggregation.

## Structural Scope

- Affected Subgraph: registered module config → workspace registry → layout header switcher → landing redirect.
- Boundary Crossings: consumer modules declare a workspace; the shell reads only the declaration.
- Risk Nodes: hidden workspace reachable by direct link; landing path that skips authorization.
- Graph Focus: sensitive-input-flow

## Expected Files

### Create

- Workspace registry, registry regression, this task packet, evidence and v0.23.0 release notes.

### Modify

- `core/router/types.ts`, `core/layout/AppLayout.tsx`, `core/layout/index.css`, `App.tsx`, five locale resources and the version/index files.

### Do Not Touch

- `pantheon-base-ui` and `pantheon-ops-ui` prototype worktrees and their pending edits.

## Implementation Notes

A workspace is visible only when its home path is accessible and either in the authorized menu or covered by its declared permission. The switcher renders only when two or more workspaces are visible, so the Base default stays a single-workspace shell. The URL remains the source of truth: refresh, share and re-login resolve the active workspace from the path.

## Method Readiness

- Consumer-Specific Controls: `AppLayout`, `ModuleConfig`, `RoutePermissionGuard`, plan entitlements, Playwright route smoke.
- Required Sensors: command, review, runtime evidence
- Required Evidence: command summary, unit regression, review summary
- Minimal Complexity Rung: reuse
- Ratchet Decision: sensor-added
- Deferred Code Issues: none

## Delivery Governance

- Design Gate: workspace ownership and authorization rules recorded here and in the intake card.
- Development Gate: limit changes to the shared shell and registry paths.
- QA Acceptance Gate: isolated runtime, 1440x900 and 390x844 Chromium, and independent review.
- GitHub Governance Gate: repo-quality-gate

## Execution Roles

- Implementer Posture: implementer
- Reviewer Posture: security, UX-QA

## Stop Points

- Publish after the merged candidate's Release Gate Summary passes.

## State Plan

- Checkpoint Expectation: release and downstream lock recorded in task evidence.
- Resume Artifacts: `.harness/evidence/2026-12-14-base-shell-workspace-switcher/summary.md`

## Verification Plan

### Frontend

- `npm --prefix frontend run test:unit`
- `npm --prefix frontend run build`
- `npm --prefix frontend run test:smoke:scripts`

### Browser / Smoke

- System route smoke with one workspace and a consumer fixture with two workspaces.

### Runtime Evidence

- Isolated real backend with a disposable MySQL schema, two loopback Redis instances and Chromium.

## Linkage

- Task ID: `2026-12-14-base-shell-workspace-switcher`
- Task Manifest: `.harness/tasks/2026-12-14-base-shell-workspace-switcher/manifest.json`
- Plan References: `docs/ops-ui-3000-migration/packets/B01.md`
- OpenSpec Change: none
- Superpowers Plan: none
- Evidence Directory: `.harness/evidence/2026-12-14-base-shell-workspace-switcher/`
- Review File: `.harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md`

## Evidence Required

- Commands and unit regression for registry visibility and landing rules.
- Independent review before release.

## Human Gates

- Maintainer visual and functional acceptance at the final workspace handoff.

## Sync expectation

Ops consumes the official assets, rebuilds the overlay, registers its own workspace and verifies the switcher.

## Foundation Release Handoff

- Shared change owner: pantheon-base
- Foundation release required: yes
- Consumer sync status: planned
- Downstream validation command: `npm run check:business-overlay` and `npm run check:shared-drift`
- Release/lock stop point: v0.23.0 published, verified, then consumed by Ops.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Quality profile declared
- [x] Regression sensor added
- [x] Delivery governance gates declared
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Publication and consumer lock verified

Closeout (2026-12-19): independent read-only closeout review recorded in `.harness/evidence/2026-12-14-base-shell-workspace-switcher/review.md` (approved with documented P2 follow-up); released as pantheon-base-v0.23.0 (tag target b9158fd5) and consumed by pantheon-ops via the v0.24.0 Foundation lock/rebuild chain (PR #266 / f651726a).
