export type CodeEditorLanguage = 'json' | 'yaml' | 'text';

export interface CodeValidationResult {
  valid: boolean;
  detail?: string;
}

export interface DiffRow {
  kind: 'unchanged' | 'added' | 'removed';
  originalLine?: number;
  modifiedLine?: number;
  text: string;
}

export const DEFAULT_SENSITIVE_KEY_PATTERN = /secret|token|password|credential/i;

export function validateCodeSyntax(
  source: string,
  language: CodeEditorLanguage,
): CodeValidationResult {
  const trimmed = source.trim();
  if (!trimmed || language === 'text') {
    return { valid: true };
  }

  if (language === 'json') {
    try {
      JSON.parse(trimmed);
      return { valid: true };
    } catch (err) {
      return {
        valid: false,
        detail: err instanceof Error ? err.message : undefined,
      };
    }
  }

  // Lightweight YAML structural check without bundling a runtime YAML parser.
  const lines = source.split(/\r?\n/);
  let inBlockScalar = false;
  let blockScalarIndent = 0;

  for (let index = 0; index < lines.length; index += 1) {
    const rawLine = lines[index];
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) {
      continue;
    }

    const leadingWhitespace = /^([ \t]*)/.exec(rawLine)?.[1] ?? '';
    if (leadingWhitespace.includes('\t')) {
      return { valid: false, detail: `L${index + 1}` };
    }

    const indent = leadingWhitespace.length;
    if (inBlockScalar) {
      if (indent > blockScalarIndent) {
        continue;
      }
      inBlockScalar = false;
    }

    const content = rawLine.trim();
    if (content === '---' || content === '...') {
      continue;
    }

    if (/:\s*[|>][+-]?\d*$/.test(content)) {
      inBlockScalar = true;
      blockScalarIndent = indent;
      continue;
    }

    let inSingle = false;
    let inDouble = false;
    let escaped = false;
    for (const ch of content) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\' && inDouble) {
        escaped = true;
        continue;
      }
      if (ch === "'" && !inDouble) {
        inSingle = !inSingle;
      } else if (ch === '"' && !inSingle) {
        inDouble = !inDouble;
      } else if (ch === '#' && !inSingle && !inDouble) {
        break;
      }
    }
    if (inSingle || inDouble) {
      return { valid: false, detail: `L${index + 1}` };
    }

    const isList = content.startsWith('- ') || content === '-';
    const isMapping = /^[^:]+:(?:\s|$)/.test(content);
    const isFlow =
      content.startsWith('{') ||
      content.startsWith('[') ||
      content.startsWith('}') ||
      content.startsWith(']');
    if (!isList && !isMapping && !isFlow && indent === 0 && lines.length > 1) {
      return { valid: false, detail: `L${index + 1}` };
    }
  }

  return { valid: true };
}

export function maskSensitiveText(
  source: string,
  pattern: RegExp = DEFAULT_SENSITIVE_KEY_PATTERN,
  maskedToken = '***',
): string {
  if (!source) {
    return source;
  }
  return source
    .split(/\r?\n/)
    .map((line) => {
      const jsonMatch = /^(\s*"([^"]+)"\s*:\s*)(.+?)(,?\s*)$/.exec(line);
      if (jsonMatch && pattern.test(jsonMatch[2])) {
        const val = jsonMatch[3].trim();
        if (val !== '{' && val !== '[' && val !== 'null') {
          return `${jsonMatch[1]}"${maskedToken}"${jsonMatch[4]}`;
        }
      }
      const kvMatch = /^(\s*([A-Za-z0-9_.-]+)\s*[:=]\s*)(.+)$/.exec(line);
      if (kvMatch && pattern.test(kvMatch[2])) {
        const val = kvMatch[3].trim();
        if (val && val !== '{' && val !== '[' && val !== '|' && val !== '>') {
          return `${kvMatch[1]}${maskedToken}`;
        }
      }
      return line;
    })
    .join('\n');
}

export function computeLineDiff(original: string, modified: string): DiffRow[] {
  const left = original === '' ? [] : original.split(/\r?\n/);
  const right = modified === '' ? [] : modified.split(/\r?\n/);
  const m = left.length;
  const n = right.length;

  if (m * n > 250_000) {
    const rows: DiffRow[] = [];
    const max = Math.max(m, n);
    for (let i = 0; i < max; i += 1) {
      if (i < m && i < n && left[i] === right[i]) {
        rows.push({ kind: 'unchanged', originalLine: i + 1, modifiedLine: i + 1, text: left[i] });
      } else {
        if (i < m) {
          rows.push({ kind: 'removed', originalLine: i + 1, text: left[i] });
        }
        if (i < n) {
          rows.push({ kind: 'added', modifiedLine: i + 1, text: right[i] });
        }
      }
    }
    return rows;
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      dp[i][j] =
        left[i] === right[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (left[i] === right[j]) {
      rows.push({ kind: 'unchanged', originalLine: i + 1, modifiedLine: j + 1, text: left[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ kind: 'removed', originalLine: i + 1, text: left[i] });
      i += 1;
    } else {
      rows.push({ kind: 'added', modifiedLine: j + 1, text: right[j] });
      j += 1;
    }
  }
  while (i < m) {
    rows.push({ kind: 'removed', originalLine: i + 1, text: left[i] });
    i += 1;
  }
  while (j < n) {
    rows.push({ kind: 'added', modifiedLine: j + 1, text: right[j] });
    j += 1;
  }
  return rows;
}

export function formatExecutionDuration(durationMs: number): string {
  if (!Number.isFinite(durationMs) || durationMs < 0) {
    return '0ms';
  }
  if (durationMs < 1000) {
    return `${Math.round(durationMs)}ms`;
  }
  const totalSeconds = durationMs / 1000;
  if (totalSeconds < 60) {
    const rounded = Number(totalSeconds.toFixed(1));
    return `${rounded}s`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = Math.round(totalSeconds % 60);
  if (remainingSeconds === 60) {
    return `${minutes + 1}m 0s`;
  }
  return `${minutes}m ${remainingSeconds}s`;
}

let fallbackIdCounter = 0;

export function generateConditionNodeId(): string {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID();
  }
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  fallbackIdCounter += 1;
  return `cond-${Date.now().toString(36)}-${fallbackIdCounter}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (globalThis.navigator?.clipboard?.writeText) {
      await globalThis.navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy.
  }

  if (globalThis.document === undefined) {
    return false;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}
