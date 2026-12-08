import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  deriveSlicePlan,
  parseEnvFileInMemory,
  redactSecrets,
  resolveNpmCommand,
} from '../../scripts/verify-slice.mjs';

test('deriveSlicePlan maps shared layout edits in pantheon-base to platform contracts and surface smoke', () => {
  const root = process.cwd();
  const plan = deriveSlicePlan({
    root,
    repoKind: 'pantheon-base',
    changedFiles: ['frontend/src/core/layout/LayoutSideMenu.tsx'],
  });

  assert.equal(plan.requiresIsolatedStack, true);
  assert.ok(plan.frontendScripts.includes('type-check'));
  assert.ok(plan.frontendScripts.includes('test:unit'));
  assert.ok(plan.frontendScripts.includes('build'));
  assert.ok(plan.smokeSuites.includes('test:smoke:platform:contracts'));
  assert.ok(plan.smokeSuites.includes('test:smoke:platform:surfaces'));
});

test('deriveSlicePlan skips isolated runtime stack for pure documentation edits', () => {
  const root = process.cwd();
  const plan = deriveSlicePlan({
    root,
    repoKind: 'pantheon-base',
    changedFiles: ['docs/README.md', '.harness/STATUS.md'],
  });

  assert.equal(plan.requiresIsolatedStack, false);
  assert.deepEqual(plan.goPackages, []);
  assert.deepEqual(plan.smokeSuites, []);
});

test('parseEnvFileInMemory extracts secrets for redaction without leaking plaintext', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-slice-base-env-'));
  const envFile = path.join(tmpDir, '.env.local');
  fs.writeFileSync(
    envFile,
    'PANTHEON_TEST_PASSWORD="top_secret_db_password_987"\nNORMAL_MODE=compat\n',
    'utf8',
  );
  try {
    const { envVars, secretValues } = parseEnvFileInMemory(envFile);
    assert.equal(envVars.NORMAL_MODE, 'compat');
    assert.equal(secretValues.length, 1);
    const scrubbed = redactSecrets('dsn uses top_secret_db_password_987', secretValues);
    assert.doesNotMatch(scrubbed, /top_secret_db_password_987/);
    assert.match(scrubbed, /\[REDACTED\]/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('resolveNpmCommand prefers direct node + npm-cli.js over .cmd shim', () => {
  const npmCmd = resolveNpmCommand(['run', 'test:scripts']);
  if (fs.existsSync(path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js'))) {
    assert.equal(npmCmd.command, process.execPath);
    assert.match(npmCmd.args[0], /npm-cli\.js$/);
  }
});
