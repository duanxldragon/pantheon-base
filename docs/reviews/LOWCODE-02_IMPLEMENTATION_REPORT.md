---
title: LOWCODE-02 生成物真实运行验收实施报告
doc_type: Assessment
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/contracts/TENANT_CONTRACT_V1.md
  - docs/designs/LOWCODE_GENERATOR_GUIDE.md
  - docs/designs/MODULE_CONTRACT.md
---

# LOWCODE-02 生成物真实运行验收实施报告

## 任务目标

证明低代码生成器（v2 业务租户平面 CRUD、无 DataScope 变体、legacy v1）生成的文件可在真实 MySQL 与 Redis 环境下完成导出、格式化、编译、数据库初始化、模块注册、权限/菜单与真实 HTTP CRUD，并验证租户 A/B 隔离与 V1 回归。

## 执行方式

使用仓库既有验收入口，未修改生成器源码：

```text
node scripts/testing/verify-tenant-generated-runtime.mjs
```

环境变量（值不写入文档）：

- `PANTHEON_TENANT_GENERATED_TEST_DSN`：隔离 MySQL 数据库
- `PANTHEON_TENANT_GENERATED_TEST_REDIS_ADDR`
- `PANTHEON_TENANT_GENERATED_TEST_REDIS_PASSWORD`

## 测试结果

- 退出码：`0`
- 回执：`.harness/evidence/2026-11-07-ops-formal-queue-foundation-gaps/resume-o4-generator-exports/3c31c0b1-4f5f-4825-8920-590ecb6a02f7/receipt.json`
- 回执 `success: true`，运行时间 `2026-12-18T12:23:53Z` 至 `2026-12-18T12:25Z` 左右。
- 覆盖 fixture：
  - `tenantv2-flat`（业务租户 V2 平面 CRUD + DataScope）
  - `tenantv2-flat-no-datascope`（同一生成物在关闭 DataScope 时租户谓词仍生效）
  - `legacyv1-flat`（V1 兼容回归）
- 每条命令退出码均为 0：三个 fixture 的 `export-*`、`gofmt` 校验、`generated-race`、`generated-vet`、`generated-build`。
- `generated-race.txt` 包含真实 `go test -race -count=1 -v ./...` 结果：
  - 生成包 `modules/business/tenantfixture/item` PASS（包含真实 MySQL 初始化/迁移、A/B 跨租户拒绝、同业务键跨租户、TenantID 注入、DataScope 与取消/并发、required bootstrap 失败零路由等用例）。
  - 生成包 `modules/business/tenantfixture/nodata` PASS（关闭 DataScope 后租户隔离仍生效）。
  - 输出中无 `--- SKIP:`。
- 每次运行生成真实 MySQL 表结构快照：`tenant-*-shape.json`、`tenant-no-datascope-*-shape.json`。

## 修改的文件

无生产代码修改。运行证据位于被 Git 忽略的 `.harness/evidence/...` 目录。

## 兼容性影响

- 未改变生成器模板、生成物契约或 V1 行为；结果证明当前 `main` 下 V2 与 V1 均通过真实运行。

## 未执行项与遗留风险

- 前端生成器 lint / type-check / build 未在本轮重跑；沿用仓库既有门禁结果。
- 生成器向导的真实浏览器交互、移动端与全部状态未做人工验收。
- 证据目录沿用历史任务路径（脚本内置路径），后续可将脚本证据目录参数化，避免归档目录与新证据混放。
