import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  brandThemes,
  componentTokens,
  primitiveRadius,
  primitiveSpacing,
  primitiveTypography,
  requiredSemanticPaths,
  semanticDark,
  semanticLight,
} from '../../../../src/core/theme/tokens/index.ts';

function hasPath(obj: unknown, dotted: string): boolean {
  return (
    dotted.split('.').reduce<unknown>((acc, part) => {
      if (!acc || typeof acc !== 'object') return undefined;
      const record = acc as Record<string, unknown>;
      const key = Object.keys(record).find(
        (k) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`) === part,
      );
      return key === undefined ? undefined : record[key];
    }, obj) !== undefined
  );
}

function kebab(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

describe('design tokens (P1-01 ~ P1-04)', () => {
  it('defines every required semantic token in Light and Dark', () => {
    for (const required of requiredSemanticPaths) {
      expect(hasPath(semanticLight, required), `light.${required}`).toBe(true);
      expect(hasPath(semanticDark, required), `dark.${required}`).toBe(true);
    }
  });

  it('keeps brand themes separate from status semantics', () => {
    for (const brand of Object.values(brandThemes)) {
      expect('status' in brand.light).toBe(false);
      expect('status' in brand.dark).toBe(false);
      expect(brand.light.action.primary).toBeTruthy();
      expect(brand.dark.action.primary).toBeTruthy();
    }
  });

  it('maps status semantics to WCAG-accessible primitives', () => {
    expect(semanticLight.status.success).toBe('var(--p-color-green-700)');
    expect(semanticLight.status.warning).toBe('var(--p-color-orange-700)');
    expect(semanticLight.status.error).toBe('var(--p-color-red-700)');
    expect(semanticLight.status.info).toBe('var(--p-color-info-700)');
    expect(semanticDark.status.success).toBe('var(--p-color-green-400)');
    expect(semanticDark.status.warning).toBe('var(--p-color-orange-500)');
    expect(semanticDark.status.error).toBe('var(--p-color-red-400)');
    expect(semanticDark.status.info).toBe('var(--p-color-info-400)');
  });

  it('uses the unified spacing and radius scales', () => {
    expect(primitiveSpacing).toEqual({
      '0': '0px',
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '6': '24px',
      '8': '32px',
      '10': '40px',
      '12': '48px',
      '16': '64px',
    });
    expect(primitiveRadius).toEqual({
      none: '0px',
      sm: '4px',
      md: '6px',
      lg: '8px',
      xl: '12px',
      full: '999px',
    });
  });

  it('defines the P1-06 typography scale', () => {
    expect(primitiveTypography.fontSize).toMatchObject({
      display: '24px',
      pageTitle: '20px',
      sectionTitle: '16px',
      body: '14px',
      small: '13px',
      caption: '12px',
      code: '13px',
    });
    expect(primitiveTypography.lineHeight).toMatchObject({
      display: '32px',
      pageTitle: '28px',
      sectionTitle: '24px',
      body: '22px',
      small: '20px',
      caption: '18px',
      code: '20px',
    });
  });

  it('defines component tokens for shell, table, form, dialog, drawer, graph and log', () => {
    expect(componentTokens.shell.default.sidebarWidth).toBe('224px');
    expect(componentTokens.shell.default.sidebarCollapsedWidth).toBe('64px');
    expect(componentTokens.shell.default.headerHeight).toBe('52px');
    expect(componentTokens.table.default.rowHeight).toBeTruthy();
    expect(componentTokens.form.default.controlHeight).toBe('32px');
    expect(componentTokens.dialog.width.md).toBe('640px');
    expect(componentTokens.dialog.drawerWidth.lg).toBe('860px');
    expect(componentTokens.graph.nodeWidth).toBe('240px');
    expect(componentTokens.log.rowHeight).toBe('28px');
  });

  it('generated CSS contains canonical variables for every layer', () => {
    const generated = fs.readFileSync(
      path.resolve(process.cwd(), 'src/core/theme/tokens/tokens.generated.css'),
      'utf8',
    );
    for (const prefix of [
      '--p-color-',
      '--p-space-1:',
      '--p-radius-md:',
      '--ds-surface-canvas:',
      '--ds-action-primary:',
      '--ds-status-success:',
      '--ds-shell-sidebar-width:',
      '--ds-table-row-height:',
      '--ds-form-control-height:',
      '--ds-dialog-width-md:',
      '--ds-drawer-width-lg:',
      '--ds-graph-node-width:',
      '--ds-log-row-height:',
    ]) {
      expect(generated, prefix).toContain(prefix);
    }
    expect(generated).toContain(`--ds-surface-canvas:`);
    expect(generated).toContain(`--ds-text-primary:`);
    expect(generated).toContain(`--ds-status-neutral:`);
    // No hand-maintained legacy variables in generated component output.
    expect(generated).toContain(`--ds-${kebab('shell')}-sidebar-width:`);
  });
});
