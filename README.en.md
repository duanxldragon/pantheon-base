# Pantheon Base

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Chinese version: [README.md](./README.md)

Pantheon Base is an enterprise backoffice foundation built as a modular monolith. It consolidates authentication, IAM, organization, configuration, audit, i18n, dynamic menus, a shared GraphStage graph foundation, and a controlled low-code generation and module-governance workflow into a reusable admin platform baseline.

The project is not intended to be just a login shell plus CRUD scaffolding. Its goal is to provide AI-friendly, sustainably evolving platform infrastructure with clear separation between system domains and business domains.

## Version

| Item                   | Value                                                                                                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current version        | [`VERSION`](./VERSION) currently reads `0.26.10`; the latest published Foundation release is `pantheon-base-v0.26.10` (2026-12-29; commit, assets and checksums are authoritative in the [GitHub Release](https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.10)), a patch release adding `?keyword=` deep-link prefill on the shared operation-log page and including the v0.26.9 installation manifest/documentation fixes |
| Release notes          | [docs/release-notes/README.md](./docs/release-notes/README.md) — per-version index (current release: [v0.26.10](./docs/release-notes/RELEASE_NOTES_v0.26.10.md)); full change log in [CHANGELOG.md](./CHANGELOG.md) |
| Release line           | `release/0.26` (compatibility metadata; immutable tags and official assets are authoritative)                                                                                                                     |
| Shell/Harness baseline | Take it from [SHELL_VERSION.json](./SHELL_VERSION.json)                                                                                                                                                           |
| Deployment guide       | [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md) (Go 1.26.11, MySQL 8, Redis 7, migrations + runtime seed, health checks, telemetry, backup/restore, and schema-aware rollback)                             |

This repository is the source of the Foundation. Consumers such as `pantheon-ops` pin an official source snapshot in `foundation-release.lock.json` and rebuild with `npm run rebuild:from-base`. The repository version, changes by version, and published releases are recorded in [`VERSION`](./VERSION), the [release notes index](./docs/release-notes/README.en.md), and [GitHub Releases](https://github.com/duanxldragon/pantheon-base/releases/latest), respectively. The latest published release, `pantheon-base-v0.26.10` (2026-12-29), is a patch release adding `?keyword=` deep-link prefill to the shared operation-log page (business overlays no longer need to override the shared component) and including the v0.26.9 installation manifest/documentation drift fixes (Go toolchain alignment, required Kubernetes secret keys and dynamic-module config, image tags), cross-repository documentation links, and packaging post-v0.26.8 dependency updates; v0.26.8 added the cross-layer i18n contract bridge, v0.26.7 synced documentation facts and shared i18n keys, v0.26.5 added route-scoped request limits and v0.26.6 was a dependency maintenance patch. Each consumer's locked Base version is authoritative in its `foundation-release.lock.json`; AWS S3/MinIO/OSS compatibility remains explicitly unverified and maintainer final sign-off remains pending in the [Foundation freeze report](./docs/releases/FOUNDATION_FREEZE_REPORT.md).

## Project and Delivery Links

- [Documentation index](./docs/README.en.md): contracts, design, development and operations.
- [Official GitHub Releases](https://github.com/duanxldragon/pantheon-base/releases/latest): published tags and immutable foundation assets.
- [Current task status](./.harness/STATUS.md) and [completed-task archive](./.harness/ARCHIVE.md): current delivery evidence and retained residuals.

## Positioning

- **Platform layer**: application shell, route composition, middleware, platform workbench, cross-domain aggregate views
- **System domains**: auth/security, users/roles/permissions, menus, organization, configuration, dictionaries, audit
- **Business domains**: integrated through `modules/business/*` and frontend manifests without directly coupling to internal system-domain implementation

## Core Capabilities

- **Auth and session**: access/refresh tokens, logout invalidation, online sessions, login logs
- **IAM and permission**: users, roles, menus, page permissions, action permissions, Casbin policy integration
- **Organization management**: departments, posts, user-organization membership, hierarchy views
- **Configuration governance**: system settings, dictionary management, cache refresh, sensitive-config protection
- **Audit**: login logs, operation logs, key write-operation audit
- **Shared shell and workspace switch**: collapsible sidebar, page tabs, command palette, theme/density/layout preferences, and permission-aware `ModuleConfig.workspace` switching.
- **Shared graph foundation (GraphStage)**: `frontend/src/components/graph/` provides a domain-neutral graph stage with zoom/pan/fit viewport, node and edge primitives, selection, drag-to-connect, edge deletion, dagre layered layout, toolbar/legend/inspector slots, read-only mode and empty/error states. It uses percentage fit padding and refits automatically when layout positions change; consumers own node status semantics and inspector forms.
- **Dynamic menus**: menu seeds, frontend manifests, component registry, build-time contract checks; registry files are discovered by name convention (frontend `*Registry.ts`, backend `*registry.go`), supporting consumer overlay injection.
- **Low-code work domain**: the physical backend paths are `backend/modules/lowcode/generator` and `backend/modules/lowcode/dynamicmodule`, and the physical frontend paths are `frontend/src/modules/lowcode/generator` and `frontend/src/modules/lowcode/dynamicmodule`; the logical work domain is grouped under `platform.lowcode`
- **Route-scoped request limits**: `backend/pkg/requestlimits` supports startup-declared and sealed route policies with bounded `MaxBodyBytes`/`Timeout`; unregistered routes retain the existing 10 MiB request-body and 30-second context timeout defaults
- **Business integration**: platform-owned `business/*` extension seams, generator support, governance contracts; concrete business repositories evolve separately

## Tech Stack

| Layer       | Technology                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| Backend     | Go 1.26.11, Gin, GORM, Casbin, Redis Token, MySQL, Redis                                                  |
| Frontend    | React 19, TypeScript, Vite, Arco Design, Zustand, i18next, `@xyflow/react@13.1.0`, `@dagrejs/dagre@3.1.5` |
| Engineering | Docker Compose, Playwright, GitHub Actions, SonarCloud, QA flow                                           |

## Repository Layout

```text
backend/                  # Go backend entrypoint, modules, shared packages
backend/modules/lowcode/   # platform.lowcode backend implementation for generator / dynamicmodule
frontend/                 # React shell, page modules, smoke tests, frontend scripts
frontend/src/core/        # shell, routing, theme, menu and workspace composition
frontend/src/components/graph/ # shared GraphStage, node card and dagre layout adapter
frontend/src/modules/lowcode/ # low-code generator and dynamic-module UI
docs/                     # contracts, designs, acceptance docs, retained history
scripts/                  # root automation, GitHub collaboration, harness checks, releases
tests/                    # root script tests, docs tests, performance scripts
.harness/                 # method evidence, task manifests, governance state
.agents/                  # repo-local agent notes, skills, schemas
.github/                  # GitHub workflows, templates, CODEOWNERS, Dependabot
config/method.config.json # pantheon-harness method-source config
database/system_init.sql  # deprecated historical reference; authoritative schema comes from migrations + runtime seed
grafana/                  # local observability config
releases/                 # foundation release metadata
schema/generated/         # generated governance outputs
```

See [Repository Layout](./docs/designs/REPOSITORY_LAYOUT.en.md) for root placement rules and local noise directories.

## Recommended Reading Order

For Chinese-first onboarding, read:

1. [README.md](./README.md)
2. [DESIGN.md](./DESIGN.md)
3. [docs/README.md](./docs/README.md)
4. [AGENTS.md](./AGENTS.md)

If you need an English entry path, continue with:

1. [docs/README.en.md](./docs/README.en.md)

## Quick Start

The toolchain baseline is Go 1.26.11. Local development, CI, and container builds follow the version declared in `go.mod`.

### 1. Start infrastructure

```bash
docker compose up -d
```

Defaults:

- MySQL: `127.0.0.1:3306`
- Redis: `127.0.0.1:6379`
- default database: `pantheon_base`
- schema is authoritative through application migrations and runtime seed; `database/system_init.sql` is historical only and no longer a build-time bootstrap path

### 2. Start backend

PowerShell example:

```powershell
$repoRoot='D:\workspace\go\pantheon-platform\pantheon-base'
$env:PANTHEON_DSN='root:dev_password_change_me@tcp(127.0.0.1:3306)/pantheon_base?charset=utf8mb4&parseTime=True&loc=Local'
$env:PANTHEON_REDIS_ADDR='127.0.0.1:6379'
$env:PANTHEON_REDIS_PASSWORD='dev_redis_password_change_me'
$env:PANTHEON_WORKSPACE_ROOT=$repoRoot
Set-Location "$repoRoot\backend"
go run ./cmd/server
```

Backend default: `http://127.0.0.1:8080`

The local placeholders above match `docker-compose.yml` defaults; production must override them through environment variables or `.env`.

### Low-code module environment variables

| Variable                          | Default (per env)                  | Meaning                                                                                                          |
| --------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `PANTHEON_ENABLE_DYNAMIC_MODULES` | production `false` / others `true` | Whether runtime registration/activation of dynamic business modules is allowed. Production must keep it disabled |
| `PANTHEON_WORKSPACE_ROOT`         | inferred from git root             | Workspace root used by the low-code generator when writing source/schema; must be an absolute path when set      |
| `PANTHEON_NODE_BIN`               | `node` from `PATH`                 | Forces the Node.js absolute binary path; mainly needed in multi-version Node setups or containerized deployments |

Full description lives in `.env.example` and [Low-Code Module Code Generation Platform Guide](./docs/designs/LOWCODE_GENERATOR_GUIDE.en.md).

### 3. Start frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend default: `http://127.0.0.1:5173`

## Common Commands

```bash
cd backend
go test ./...
cd frontend
npm run type-check
npm run lint
npm run test:unit
npm run build
npm run build:lib
npm run test:smoke:platform
npm run test:smoke:system
npm run test:smoke:all
# Illustrative next-release placeholders only; replace the version and candidate commit before use
npm run release:foundation:manifest -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>
npm run release:foundation:cut -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>
npm run release:foundation:publish -- --release-version pantheon-base-v<X.Y.Z> --release-line release/<X.Y> --base-commit <40-char-commit>
```

## Quality and Security Gates

The active `solo dev merge rules` ruleset on `main` requires these status checks: `Quality Gates`, `Security Gates`, `Unit Tests`, and `CI Summary` (along with pull-request, deletion, and non-fast-forward protections):

- `Quality Gates` for docs governance, frontend contract checks, backend tests, duplication, and lightweight smoke
- `Security Gates` for secret scan, workflow posture, dependency reports, CodeQL scan, and the CodeQL alert gate
- `Unit Tests` for frontend and backend unit suites, with `CI Summary` aggregating CI results
- SonarCloud runs `SonarCloud Code Analysis` through [`.github/workflows/sonarcloud.yml`](./.github/workflows/sonarcloud.yml) on pull requests and `main`; it is not currently in the required-check set, but it is used for code-quality tracking and Release Gate evidence

The foundation release gate defined in [`.github/workflows/release-gate.yml`](./.github/workflows/release-gate.yml) additionally requires: a `main` SonarCloud analysis for the candidate commit with Quality Gate `OK` and zero unresolved `BUG`, `VULNERABILITY`, or `CODE_SMELL` issues; zero reachable govulncheck vulnerabilities; clean root/frontend npm audit; full smoke success; and required CI checks green on the candidate commit (open pull requests are reported as an advisory warning and do not block release).

This section describes gate **definitions** and checked-in policy only; pass/fail status is whatever the latest `main` run of the required checks reports (see [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) and the repository Actions page).

For remediation and acceptance progress, see [Current Status](./.harness/STATUS.md). Completed tasks and historical checkpoints are listed in the [Archive Index](./.harness/ARCHIVE.md).

## Document Entry

- [DESIGN.md](./DESIGN.md): top-level architecture and domain boundaries
- [docs/README.md](./docs/README.md): Chinese-first full documentation index
- [docs/README.en.md](./docs/README.en.md): English companion index
- [.agents/skills/README.md](./.agents/skills/README.md): repository-local agent workflow skills for PR closure, GitHub comment automation, and CI triage
- [docs/designs/REPOSITORY_LAYOUT.en.md](./docs/designs/REPOSITORY_LAYOUT.en.md): root layout and file placement rules
- [docs/designs/QUALITY_AND_SECURITY_STRATEGY.md](./docs/designs/QUALITY_AND_SECURITY_STRATEGY.md): code quality and security governance strategy
- [docs/designs/FOUNDATION_RELEASE_MODEL.md](./docs/designs/FOUNDATION_RELEASE_MODEL.md): foundation release and consumer-upgrade model
- [SECURITY.md](./SECURITY.md): GitHub Security policy entry

## GitHub Presentation

Recommended repository description:

```text
Enterprise admin foundation with modular monolith, IAM, audit, i18n, dynamic menus, and controlled low-code module generation.
```

Recommended topics:

```text
go, gin, gorm, react, typescript, vite, arco-design, casbin, iam, audit, i18n, admin-dashboard, modular-monolith, low-code, enterprise-platform
```

Preferred external positioning:

- `Enterprise admin foundation`
- `Modular monolith backoffice platform`
- `Controlled low-code generation workflow`

Currently checked-in community files: `README.md`, `README.en.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `.github/CODEOWNERS`, `.github/dependabot.yml`, `.github/pull_request_template.md`, and three issue templates under `.github/ISSUE_TEMPLATE/` (`bug_report.md`, `feature_request.md`, `question.md`). `CODE_OF_CONDUCT.md` is **not** present.

Avoid claiming, for now:

- `runtime low-code platform`
- `hot-pluggable low-code PaaS`
- `visual builder for non-engineers`

The reason is straightforward: the current version already delivers a controlled generation and governance workflow, but generated modules still require backend restart and frontend rebuild before activation.
