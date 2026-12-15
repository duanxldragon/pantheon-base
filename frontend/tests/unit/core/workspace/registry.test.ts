import { describe, expect, it } from 'vitest';

import {
  collectShellWorkspaces,
  DEFAULT_SHELL_WORKSPACE_KEY,
  resolveAccessibleWorkspaces,
  resolveWorkspaceForPath,
  resolveWorkspaceLandingPath,
  type ShellWorkspaceAccess,
  type ShellWorkspaceEntry,
} from '../../../../src/core/workspace/registry';
import type { ModuleConfig } from '../../../../src/core/router/types';

function buildModule(workspace?: ModuleConfig['workspace']): ModuleConfig {
  return {
    name: 'ops-fixture',
    scope: 'business',
    routes: [],
    workspace,
  };
}

const OPS_WORKSPACE = {
  key: 'ops',
  titleKey: 'app.workspace.ops',
  homePath: '/ops/workbench',
  matchPaths: ['/ops', '/business'],
  permission: 'business:deploy:task:view',
};

function access(overrides: Partial<ShellWorkspaceAccess> = {}): ShellWorkspaceAccess {
  return {
    isAdmin: false,
    hasPerm: () => false,
    hasMenuEntry: () => true,
    isPathAccessible: () => true,
    ...overrides,
  };
}

describe('shell workspace registry', () => {
  it('returns the default system workspace when no consumer declares one', () => {
    const workspaces = collectShellWorkspaces([buildModule()]);
    expect(workspaces).toHaveLength(1);
    expect(workspaces[0].key).toBe(DEFAULT_SHELL_WORKSPACE_KEY);
    expect(workspaces[0].homePath).toBe('/dashboard');
  });

  it('collects a consumer workspace and always owns its home path', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]);
    const ops = workspaces.find((workspace) => workspace.key === 'ops');
    expect(ops?.homePath).toBe('/ops/workbench');
    expect(ops?.matchPaths).toContain('/ops/workbench');
  });

  it('normalizes trailing slashes in workspace home and match paths', () => {
    const workspaces = collectShellWorkspaces([
      buildModule({
        ...OPS_WORKSPACE,
        homePath: '/ops/workbench/',
        matchPaths: ['/ops///', 'business'],
      }),
    ]);
    const ops = workspaces.find((workspace) => workspace.key === 'ops');
    expect(ops?.homePath).toBe('/ops/workbench');
    expect(ops?.matchPaths).toContain('/ops');
    expect(ops?.matchPaths).toContain('/business');
  });

  it('rejects a workspace without a key, title or home path', () => {
    expect(() =>
      collectShellWorkspaces([buildModule({ ...OPS_WORKSPACE, homePath: '' })]),
    ).toThrow(/homePath/);
  });

  it('rejects a duplicated workspace key', () => {
    expect(() =>
      collectShellWorkspaces([buildModule(OPS_WORKSPACE), buildModule(OPS_WORKSPACE)]),
    ).toThrow(/declared more than once/);
  });

  it('resolves the owner of a path by the longest matching prefix', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]);
    expect(resolveWorkspaceForPath(workspaces, '/business/deploy/task/12')?.key).toBe('ops');
    expect(resolveWorkspaceForPath(workspaces, '/system/user')?.key).toBe(
      DEFAULT_SHELL_WORKSPACE_KEY,
    );
    expect(resolveWorkspaceForPath(workspaces, '/unknown')).toBeUndefined();
  });

  it('hides a workspace whose home is not accessible or authorized', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]);
    const visible = resolveAccessibleWorkspaces(
      workspaces,
      access({
        hasMenuEntry: (path) => path === '/dashboard',
        isPathAccessible: (path) => path !== '/ops/workbench',
      }),
    );
    expect(visible.map((workspace) => workspace.key)).toEqual([DEFAULT_SHELL_WORKSPACE_KEY]);
  });

  it('keeps a workspace whose home permission is granted even without a menu entry', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]);
    const visible = resolveAccessibleWorkspaces(
      workspaces,
      access({
        hasPerm: (permission) => permission === OPS_WORKSPACE.permission,
        hasMenuEntry: (path) => path === '/dashboard',
      }),
    );
    expect(visible.map((workspace) => workspace.key)).toContain('ops');
  });

  it('lands in the workspace that owns the authorized menu path', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]);
    const landing = resolveWorkspaceLandingPath({
      accessibleWorkspaces: workspaces,
      hasDashboardPermission: false,
      fallbackMenuPath: '/business/deploy/task',
    });
    expect(landing).toBe('/business/deploy/task');
  });

  it('never lands on the dashboard when the user lacks its permission', () => {
    const workspaces = collectShellWorkspaces([buildModule(OPS_WORKSPACE)]) as ShellWorkspaceEntry[];
    const landing = resolveWorkspaceLandingPath({
      accessibleWorkspaces: workspaces,
      hasDashboardPermission: false,
      fallbackMenuPath: null,
    });
    expect(landing).toBe('/ops/workbench');
  });

  it('falls back to the dashboard for a system-only operator', () => {
    const workspaces = collectShellWorkspaces([]);
    const landing = resolveWorkspaceLandingPath({
      accessibleWorkspaces: workspaces,
      hasDashboardPermission: true,
      fallbackMenuPath: null,
    });
    expect(landing).toBe('/dashboard');
  });
});
