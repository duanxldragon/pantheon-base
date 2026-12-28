# Pantheon Base v0.26.9 发布说明

- 修复安装清单与文档漂移：Dockerfile 与 DEPLOYMENT_GUIDE 对齐 Go 1.26.12；`k8s/secret.yaml.example` 补齐 DEPLOYMENT_GUIDE §4 必需 active 键与 `pantheon_base` 库名；`k8s/configmap.yaml` 增加 `PANTHEON_ENABLE_DYNAMIC_MODULES=false`；Kubernetes 清单/README 镜像 tag 更新为 v0.26.9。
- 修复文档跨仓链接、认证源码路径与 smoke README 命令路径，并补齐 v0.26.8 i18n 合同桥接任务证据元数据。
- 打包 v0.26.8 之后已合入 main 的依赖更新（lint-staged、frontend npm 依赖、golangci-lint action）。
- 无数据库迁移、业务 API、权限、菜单、审计或 i18n 数据合同变更；消费者通过官方 Foundation 资产锁定并重建 `pantheon-base-v0.26.9`。
