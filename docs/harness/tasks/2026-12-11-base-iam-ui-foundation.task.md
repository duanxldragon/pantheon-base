---
title: Base IAM list improvements and Foundation v0.22.0
doc_type: Remediation
layer: system/iam
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/SYSTEM_IAM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
---

# Task Packet: 2026-12-11-base-iam-ui-foundation

## Goal

Add role metadata, the authorization matrix shortcut and narrow-screen user batch actions to the existing Base lists. Verify the shared behavior and publish it for Ops consumption.

## Primary Layer

system/iam

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform` for the isolated smoke runner and Foundation packaging.
- `system/iam` for API authorization and the role and user lists.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: permission-policy
- Portable Failure Class: runtime-evidence-gap
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - runtime-quality
  - maintainability

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/SYSTEM_IAM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- Role list data scope, permission and member counts, and entry to the existing authorization matrix.
- User selection and existing batch actions at widths of 768px and below.
- Isolated smoke runner regression and the official Foundation release.

### Out

- Product shell and theme redesign.
- Changes to permission assignments, menu paths, schema, and Ops business pages.

## Structural Scope

- Affected Subgraph: role list handler → member-read Casbin policy → tenant-scoped count → role list table.
- Boundary Crossings: `system/iam` uses resolved request tenancy and the existing API policy enforcer. Ops receives shared changes through Foundation.
- Risk Nodes: role member endpoint policy and tenant-bound membership join.
- Graph Focus: sensitive-input-flow

## Expected Files

### Create

- Role member count regression, this task packet, evidence, and v0.22.0 release notes.

### Modify

- IAM role and user list UI, role list DTO and service, shared Casbin check, five locale resources, and browser smoke launcher.

### Do Not Touch

- `pantheon-base-ui` and `pantheon-ops-ui` prototype worktrees and their pending edits.

## Implementation Notes

The count follows the role members GET policy for the concrete role path. Eligible roles with zero members return zero. The optional field is omitted when permission or data is unavailable.

## Method Readiness

- Consumer-Specific Controls: RoleMemberDrawer, role list handler/service, AppTable, TableBatchActionBar, and real-backend Playwright.
- Required Sensors: command, review, runtime evidence
- Required Evidence: command summary, screenshot, smoke result, review summary
- Minimal Complexity Rung: reuse
- Ratchet Decision: sensor-added
- Deferred Code Issues: none

## Delivery Governance

- Design Gate: scope and authorization boundary recorded in the intake card and IAM contract.
- Development Gate: limit changes to listed IAM and shared verification paths.
- QA Acceptance Gate: isolated runtime, 1440x900 and 390x844 Chromium, and independent review.
- GitHub Governance Gate: repo-quality-gate

## Execution Roles

- Implementer Posture: implementer
- Reviewer Posture: security, UX-QA

## Stop Points

- Publish after the merged candidate's Release Gate Summary passes.

## State Plan

- Checkpoint Expectation: release and downstream lock recorded in task evidence.
- Resume Artifacts: `.harness/evidence/2026-12-11-base-iam-ui-foundation/summary.md`

## Verification Plan

### Backend

- `go test -race ./...` with isolated MySQL and Redis.

### Frontend

- `npm --prefix frontend run test:smoke:scripts`
- `npm run verify:slice`

### Browser / Smoke

- System route smoke, role list to authorization drawer, and responsive user batch selection with pagination.

### Runtime Evidence

- Isolated real backend with a disposable MySQL schema, two loopback Redis instances and Chromium.

## Linkage

- Task ID: `2026-12-11-base-iam-ui-foundation`
- Task Manifest: `.harness/tasks/2026-12-11-base-iam-ui-foundation/manifest.json`
- Plan References: none
- OpenSpec Change: none
- Superpowers Plan: none
- Evidence Directory: `.harness/evidence/2026-12-11-base-iam-ui-foundation/`
- Review File: `.harness/evidence/2026-12-11-base-iam-ui-foundation/review.md`

## Evidence Required

- Commands and screenshots with role/member permission counterexamples and user selection states.
- Independent review before release.

## Human Gates

- Maintainer visual and functional acceptance at the final workspace handoff.

## Sync expectation

Ops consumes the official assets, rebuilds the overlay, and verifies shared drift before the business UI migration.

## Foundation Release Handoff

- Shared change owner: pantheon-base
- Foundation release required: yes
- Consumer sync status: planned
- Downstream validation command: `npm run check:business-overlay` and `npm run check:shared-drift`
- Release/lock stop point: v0.22.0 published, verified, then consumed by Ops.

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
