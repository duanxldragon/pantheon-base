import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  parseReleaseArgs,
  planReleaseTagAndDispatch,
} from '../../../scripts/foundation-release/cut-release-tag.mjs';

test('parseReleaseArgs derives release line and rejects invalid release tag names', () => {
  const parsed = parseReleaseArgs(['--release-version', 'pantheon-base-v0.21.0', '--dry-run']);
  assert.equal(parsed.releaseLine, 'release/0.21');
  assert.equal(parsed.dryRun, true);

  assert.throws(
    () => parseReleaseArgs(['--release-version', 'v0.21.0']),
    /expected pantheon-base-v/,
  );
});

test('planReleaseTagAndDispatch includes downstream pantheon-ops compatibility check when sibling repo exists', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cut-release-tag-ops-'));
  const fakeOpsDir = path.join(tmpDir, 'pantheon-ops');
  const rebuildScript = path.join(fakeOpsDir, 'scripts', 'business-overlay', 'rebuild-from-base.mjs');
  fs.mkdirSync(path.dirname(rebuildScript), { recursive: true });
  fs.writeFileSync(rebuildScript, '// stub\n', 'utf8');

  try {
    const fakeSha = 'f33b38d67e5aedb1784c292441579bbd1b62543d';
    const parsed = parseReleaseArgs([
      '--release-version',
      'pantheon-base-v0.21.0',
      '--ops',
      fakeOpsDir,
    ]);
    const plan = planReleaseTagAndDispatch(parsed, {
      exec: () => fakeSha,
    });

    assert.equal(plan.targetCommit, fakeSha);
    assert.equal(plan.hasSiblingOps, true);
    assert.equal(plan.plannedSteps[0].name, 'verify-downstream-ops-compat');
    assert.equal(plan.plannedSteps.at(-1).name, 'dispatch-foundation-release-cut');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
