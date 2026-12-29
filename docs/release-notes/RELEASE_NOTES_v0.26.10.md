# Pantheon Base v0.26.10 发布说明

- 共享操作日志页支持 `?keyword=` 深链预填（按 128 字符截断），业务 overlay（pantheon-ops 告警中心）可直接链接到预筛的操作日志，无需覆写共享 `system/audit` 组件。
- 包含 v0.26.9 已交付的安装清单与文档修复：Go 1.26.12 工具链对齐、`k8s/secret.yaml.example` 必需键与 `pantheon_base` 库名、`PANTHEON_ENABLE_DYNAMIC_MODULES=false`、镜像 tag、文档跨仓链接与依赖更新。
- 无数据库迁移、业务 API、权限、菜单、审计或 i18n 数据合同变更；消费者通过官方 Foundation 资产锁定并重建 `pantheon-base-v0.26.10`。
