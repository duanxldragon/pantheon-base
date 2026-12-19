# IAM list changes and Foundation v0.22.0

The role list displays the saved data scope, explicit permission count and authorized member count. It opens the existing authorization matrix from the row menu. The user list reveals actions after selection at 768px and below.

- The member-count query and member lists use the current tenant and membership binding. Role-specific read policy permits the count, including an explicit zero when there are no members.
- The isolated smoke runner passes the backend and web endpoints through environment variables. The runner regression covers a preset CLI port, the isolated override and forwarded Playwright arguments.
- Chromium captured the role list at 1440×900 and the authorization drawer at 390×844 against a real backend. A browser fixture exercised 390px user selection, partial permission and clearing, plus the 768px breakpoint. Pagination is below the table after mobile selection. [Role list](screenshots/role-list-1440.png) · [Authorization drawer](screenshots/role-authorization-390.png) · [User selection](screenshots/mobile-selected.png) · [Cleared selection](screenshots/mobile-cleared.png)
- The canonical isolated verifier passed all 13 steps, including full Windows CGO race, 271 frontend unit cases, the production build and 18 real-backend route smoke cases. [Runtime receipt](runtime.json)
- The final smoke-script suite passed 32 cases. The Windows signal regression fails against the prior runner behavior and passes with the repaired exit handling. Two independent reviews approved the candidate. [Review](review.md)
- A targeted browser pass exercised both lists in dark mode, reduced motion and 200% CSS zoom. Response fixtures covered role loading, empty, failure and denied states. [Dark role list](screenshots/role-dark-1440.png) · [Dark user list](screenshots/user-dark-1440.png) · [Role empty state](screenshots/role-empty-390.png)
- The hosted release gate targets the SHA merged to `main`. Ops adoption follows the verified GitHub release assets. [Release notes](notes/release-notes.md) · [Upgrade notes](notes/upgrade-notes.md)

## Full Smoke follow-up

PR #553 merged as `70d124e7`. The hosted Full Smoke run stopped when the control-thickness test measured zero visible controls on the department page, and Release Gate Summary failed on the same SHA. [Full Smoke run](https://github.com/duanxldragon/pantheon-base/actions/runs/48643133909) · [Release Gate](https://github.com/duanxldragon/pantheon-base/actions/runs/48643133976)

The original assertion passed on a focused Windows rerun. The follow-up test waits for the textbox in the current search region before measuring the existing control styles. All 44 cases in `backoffice-ui-visual.spec.ts` passed against an isolated backend with Chromium after the change. Hosted verification of the follow-up and publication of Foundation v0.22.0 are pending.

The scoped verifier passed all 11 steps, including 271 frontend unit tests, the production build and 18 real-backend route smoke cases. The smoke-script suite passed all 32 cases on a serial rerun after a port occupation test timed out waiting for readiness during parallel execution. Independent review found no P0 or P1 issue in the follow-up.

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: 角色/用户列表与隔离验证器改进已通过独立评审、真实浏览器与运行证据，随 pantheon-base-v0.22.0 发布，pantheon-ops 通过 PR #260（c94d7e97）采用该 Foundation；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
