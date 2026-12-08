#!/usr/bin/env node

/**
 * One-Command Foundation Release Tag & Workflow Dispatcher (`npm run release:tag-and-dispatch`).
 *
 * Eliminates the manual multi-step tag-creation bottleneck in `foundation-release-cut.yml`:
 * 1. Validates `pantheon-base-vX.Y.Z` naming and clean git candidate SHA.
 * 2. When sibling `../pantheon-ops` exists, stages a temporary downstream compatibility
 *    assembly in `.tmp/downstream-ops-compat` (preventing FR-021 downstream breakage).
 * 3. Creates & pushes the annotated immutable git tag and dispatches `foundation-release-cut.yml`
 *    using hidden Windows subprocesses (`windowsHide: true`).
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const RELEASE_TAG_PATTERN = /^pantheon-base-v(\d+)\.(\d+)\.(\d+)$/;

export function parseReleaseArgs(argv) {
  const options = {
    root: process.cwd(),
    releaseVersion: null,
    releaseLine: null,
    targetCommit: null,
    opsRoot: '../pantheon-ops',
    skipDownstreamCheck: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--skip-downstream-check') options.skipDownstreamCheck = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--root') options.root = path.resolve(argv[++i] ?? '');
    else if (arg === '--release-version' || arg === '--version') options.releaseVersion = argv[++i] ?? null;
    else if (arg === '--release-line') options.releaseLine = argv[++i] ?? null;
    else if (arg === '--commit') options.targetCommit = argv[++i] ?? null;
    else if (arg === '--ops') options.opsRoot = argv[++i] ?? options.opsRoot;
    else throw new Error(`Unknown argument: ${arg}`);
  }

  if (!options.help) {
    const match = RELEASE_TAG_PATTERN.exec(options.releaseVersion ?? '');
    if (!match) {
      throw new Error(
        `Invalid --release-version "${options.releaseVersion ?? ''}" (expected pantheon-base-v<major>.<minor>.<patch>)`,
      );
    }
    if (!options.releaseLine) {
      options.releaseLine = `release/${match[1]}.${match[2]}`;
    }
  }
  return options;
}

function runHiddenExec(bin, args, cwd) {
  return execFileSync(bin, args, {
    cwd,
    encoding: 'utf8',
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

export function planReleaseTagAndDispatch(options, { exec = runHiddenExec } = {}) {
  const root = path.resolve(options.root);
  const resolvedOps = path.resolve(root, options.opsRoot);
  const opsRebuildScript = path.join(resolvedOps, 'scripts', 'business-overlay', 'rebuild-from-base.mjs');
  const hasSiblingOps = !options.skipDownstreamCheck && fs.existsSync(opsRebuildScript);

  const commit = options.targetCommit
    ? exec('git', ['rev-parse', '--verify', `${options.targetCommit}^{commit}`], root)
    : exec('git', ['rev-parse', 'HEAD'], root);

  const plannedSteps = [];
  if (hasSiblingOps) {
    plannedSteps.push({
      name: 'verify-downstream-ops-compat',
      bin: process.execPath,
      args: [
        opsRebuildScript,
        '--ops',
        resolvedOps,
        '--dev-local-base',
        root,
        '--target',
        path.join(root, '.tmp', 'downstream-ops-compat'),
      ],
      cwd: root,
    });
  }
  plannedSteps.push(
    {
      name: 'create-annotated-tag',
      bin: 'git',
      args: ['tag', '-a', options.releaseVersion, commit, '-m', `Release ${options.releaseVersion}`],
      cwd: root,
    },
    {
      name: 'push-immutable-tag',
      bin: 'git',
      args: ['push', 'origin', `refs/tags/${options.releaseVersion}`],
      cwd: root,
    },
    {
      name: 'dispatch-foundation-release-cut',
      bin: 'gh',
      args: [
        'workflow',
        'run',
        'foundation-release-cut.yml',
        '-f',
        `release_version=${options.releaseVersion}`,
        '-f',
        `release_line=${options.releaseLine}`,
        '-f',
        `target_commit=${commit}`,
        '-f',
        'dry_run=false',
      ],
      cwd: root,
    },
  );

  return {
    releaseVersion: options.releaseVersion,
    releaseLine: options.releaseLine,
    targetCommit: commit,
    hasSiblingOps,
    plannedSteps,
  };
}

function main(argv) {
  const options = parseReleaseArgs(argv);
  if (options.help) {
    console.log(
      'Usage: node scripts/foundation-release/cut-release-tag.mjs --release-version pantheon-base-vX.Y.Z [--commit <sha>] [--dry-run]',
    );
    return 0;
  }

  const plan = planReleaseTagAndDispatch(options);
  if (options.dryRun) {
    console.log(JSON.stringify({ dryRun: true, ...plan }, null, 2));
    return 0;
  }

  for (const step of plan.plannedSteps) {
    console.log(`[release] ${step.name}: ${step.bin} ${step.args.join(' ')}`);
    runHiddenExec(step.bin, step.args, step.cwd);
  }
  console.log(`OK tagged and dispatched ${plan.releaseVersion} at ${plan.targetCommit}`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (err) {
    console.error(`Release tag & dispatch failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exitCode = 1;
  }
}
