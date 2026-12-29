# 2026-12-29-base-v02610-release 总结

## 背景

pantheon-ops PR #319 为告警中心到操作日志的深链增加了 `?keyword=` 预填，但直接修改了共享文件 `frontend/src/modules/system/audit/OperationLogList.tsx`，在 Base v0.26.9 消费时会形成非法共享漂移并回退该功能。维护者选择按 Base-first 把该共享行为补进 Base 并发布 v0.26.10，再由 pantheon-ops 消费。

## 实现

- `frontend/src/modules/system/audit/OperationLogList.tsx`：初始化 `query.keyword` 时读取 `searchParams.get('keyword')` 并截断到 128 字符；保留现有 `detailId` 深链逻辑。
- 版本与文档：`VERSION=0.26.10`、CHANGELOG、README 中英文、发布说明索引、`RELEASE_NOTES_v0.26.10.md`、Kubernetes 镜像 tag 与 cut notes。
- 任务包、证据与评审记录在本任务目录；`TASK_INDEX` 由 harness helper 重新生成。

## 验证

- 本地前端 type-check、文档/harness/boundary/evidence/review 检查由本任务记录；Base PR 与 main 必需 CI 门禁提供最终验证。
- 发布：Release Gate Summary 成功、annotated tag 指向目标 commit、四资产校验通过后完成。

## 发布结果

- 以 GitHub Release `pantheon-base-v0.26.10` 的不可变 tag、资产与校验和为准；后续 pantheon-ops 消费证据独立记录在 Ops 仓库。
