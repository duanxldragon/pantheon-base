# Consumer impact — pantheon-ops

Ops registers its operations workspace from the business overlay module list, without shell copies:

```ts
export const OpsInitModule = defineModule({
  name: 'opsinit',
  scope: 'business',
  routes: [{ path: '/ops/workbench', titleKey: 'business.opsinit.workbench.title', component: OpsWorkbench }],
  workspace: {
    key: 'ops',
    titleKey: 'app.workspace.ops',
    homePath: '/ops/workbench',
    matchPaths: ['/ops', '/business'],
    permission: 'business:deploy:task:view',
  },
});
```

- The switcher then shows `系统管理` and `运维控制台` for a user authorized in both.
- A user with only business permissions lands on `/ops/workbench` because `/dashboard` is not in their authorized menu.
- Ops must add `app.workspace.ops` to its business locale fallbacks; Base already ships `app.workspace.system` and `app.workspace.switchLabel` in five locales.
- Ops consumes the official `pantheon-base-v0.23.0` assets through `fetch:base-release` and `rebuild:from-base`, then verifies `check:business-overlay` and `check:shared-drift`.
