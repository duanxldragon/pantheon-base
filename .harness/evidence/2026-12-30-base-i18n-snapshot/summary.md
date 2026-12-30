# Base i18n governance

Candidate based on ffda334d, Windows host, isolated Docker MySQL and Redis. No live writes. Ops integration deferred until a Foundation release.

The original snapshot counted inherited English for 280 keys per target locale. Explicit translations restore 3109 owned keys in each locale. Placeholder names match Chinese. Read-only comparison against the local Base database covers 164 distinct keys without gaps. A temporary copy of consumer resources with the updated exporter and Base overrides reduces 873 missing business keys to 45 per target locale. This simulation does not modify the consumer.

The initial Windows PATH collision was confined to the verifier process. The first unit run timed out starting workers. Retry uses normalized PATH and VITEST_MAX_WORKERS=3.

## Verification

- The method receipt matches using the repository check with --allow-descendant. The exact checkout check reports the newer Harness checkout. No pin changed.
- Intake card, task packet, frontmatter, whitespace checks and snapshot fixture passed. The fixture exercises extensions, overrides, generated resources, a same-text translation and stale output.
- The first two isolated race runs exceeded the 10 minute Go timeout. Temporary flush settings in those disposable containers were discarded. Replaced per-row test reads with a batch query, retaining per-locale assertions. The final backend verify:slice used GOFLAGS=-timeout=25m and stock Docker MySQL 8.0 plus Redis 7 instances. The entire system/i18n package passed under -race in 803.646s. Server compilation passed. Health polling timed out when two fresh stacks started together.
- The separate system:i18n suite reuses the slice runner with a 240-second readiness window. Five tests passed, including read-only role restrictions, CSV import, refresh, CRUD and the overview drawer. The previous screenshot showed blank zero counts. Final screenshot at .tmp/i18n-coverage-final.png shows 385 rows, 161 distinct keys, 5 locales with 161 covered and 0 missing, and explicit zero totals. The isolated database differs from the developer database.
- No Foundation release or consumer update performed. Existing database text remains authoritative, including any English text saved historically. The 840 translations have structural checks but no native-speaker sign-off.
- Final frontend verify:slice passed all 11 steps, including type checking, linting, audit, 354 unit tests, production build and all 18 real-backend route tests. The route suite reruns the same runtime stage that timed out on the backend pass.
- Release follow-up for v0.26.11 supersedes deferral above. Dependabot 63–67 addressed by OTLP 1.48.0 and minimatch 11.0.25. npm audit reported zero vulnerabilities. CI verifies the integrated candidate. The local security-diff-scan command is unavailable, so GitHub security checks remain required.

维护者批准临时 OSV 例外，仅限 backend/go.mod 唯一命中 go.opentelemetry.io/otel/exporters/otlp/otlptrace 1.48.0、GHSA-fjhj-hvgg-j937，且公告仍标记 < 1.3.0、无调用分析。保留原报告并用原生配置复扫，2027-01-13 UTC 零点失效。下次升级复核上游数据并移除。
