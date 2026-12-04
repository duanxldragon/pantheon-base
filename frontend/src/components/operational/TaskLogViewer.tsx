import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Input, Select, Switch, Tag } from '@arco-design/web-react';
import { IconCheck, IconCopy, IconDownload } from '@arco-design/web-react/icon';
import { useTranslation } from 'react-i18next';
import { copyTextToClipboard } from './codeHelpers';
import { filterTaskLogChunks, mergeTaskLogChunks } from './logBuffer';
import type { OperationalDataState, TaskLogChunk, TaskLogViewerLabels } from './types';
import './operational.css';

export interface TaskLogViewerProps {
  title: React.ReactNode;
  chunks: TaskLogChunk[];
  labels: TaskLogViewerLabels;
  state?: OperationalDataState;
  windowSize?: number;
  keyword?: string;
  onKeywordChange?: (keyword: string) => void;
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  wrap?: boolean;
  onWrapChange?: (wrap: boolean) => void;
  levels?: string[];
  onLevelsChange?: (levels: string[]) => void;
  sources?: string[];
  onSourcesChange?: (sources: string[]) => void;
  followTail?: boolean;
  downloadFileName?: string;
}

function formatLogLineForExport(chunk: TaskLogChunk) {
  const parts = [`#${chunk.sequence}`];
  if (chunk.timestamp) {
    parts.push(`[${chunk.timestamp}]`);
  }
  if (chunk.level ?? chunk.stream) {
    parts.push(`[${chunk.level ?? chunk.stream}]`);
  }
  if (chunk.source) {
    parts.push(`[${chunk.source}]`);
  }
  parts.push(chunk.content);
  return parts.join(' ');
}

export default function TaskLogViewer({
  title,
  chunks,
  labels,
  state = 'ready',
  windowSize,
  keyword,
  onKeywordChange,
  paused,
  onPausedChange,
  wrap,
  onWrapChange,
  levels,
  onLevelsChange,
  sources,
  onSourcesChange,
  followTail = true,
  downloadFileName = 'task-logs.log',
}: Readonly<TaskLogViewerProps>) {
  const { t } = useTranslation();
  const [localKeyword, setLocalKeyword] = useState('');
  const [localPaused, setLocalPaused] = useState(false);
  const [localWrap, setLocalWrap] = useState(false);
  const [localLevels, setLocalLevels] = useState<string[]>([]);
  const [localSources, setLocalSources] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(followTail);
  const rowsContainerRef = useRef<HTMLDivElement | null>(null);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const effectiveKeyword = keyword ?? localKeyword;
  const effectivePaused = paused ?? localPaused;
  const effectiveWrap = wrap ?? localWrap;
  const effectiveLevels = levels ?? localLevels;
  const effectiveSources = sources ?? localSources;

  const mergedChunks = useMemo(
    () => mergeTaskLogChunks([], chunks, windowSize),
    [chunks, windowSize],
  );

  // Freeze displayed buffer while paused without violating react-hooks/set-state-in-effect.
  const [prevPaused, setPrevPaused] = useState(effectivePaused);
  const [frozenChunks, setFrozenChunks] = useState<TaskLogChunk[] | null>(() =>
    effectivePaused ? mergedChunks : null,
  );
  if (prevPaused !== effectivePaused) {
    setPrevPaused(effectivePaused);
    setFrozenChunks(effectivePaused ? mergedChunks : null);
    if (!effectivePaused) {
      setAutoScrollEnabled(followTail);
    }
  }

  const activeChunks = effectivePaused && frozenChunks ? frozenChunks : mergedChunks;

  const bufferedCount = useMemo(() => {
    if (!effectivePaused || !frozenChunks) {
      return 0;
    }
    const lastFrozenSeq = frozenChunks.at(-1)?.sequence ?? -1;
    return mergedChunks.filter((item) => item.sequence > lastFrozenSeq).length;
  }, [effectivePaused, frozenChunks, mergedChunks]);

  const availableLevels = useMemo(() => {
    const set = new Set<string>();
    activeChunks.forEach((chunk) => {
      if (chunk.level) {
        set.add(chunk.level);
      }
    });
    return [...set].sort();
  }, [activeChunks]);

  const availableSources = useMemo(() => {
    const set = new Set<string>();
    activeChunks.forEach((chunk) => {
      if (chunk.source) {
        set.add(chunk.source);
      }
    });
    return [...set].sort();
  }, [activeChunks]);

  const visibleChunks = useMemo(
    () =>
      filterTaskLogChunks(activeChunks, {
        keyword: effectiveKeyword,
        levels: effectiveLevels,
        sources: effectiveSources,
      }),
    [activeChunks, effectiveKeyword, effectiveLevels, effectiveSources],
  );

  const hasTimestamp = useMemo(
    () => visibleChunks.some((chunk) => Boolean(chunk.timestamp)),
    [visibleChunks],
  );

  useEffect(() => {
    if (effectivePaused || !autoScrollEnabled || !rowsContainerRef.current) {
      return;
    }
    rowsContainerRef.current.scrollTop = rowsContainerRef.current.scrollHeight;
  }, [autoScrollEnabled, effectivePaused, visibleChunks]);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) {
        clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const updateKeyword = (value: string) => {
    setLocalKeyword(value);
    onKeywordChange?.(value);
  };

  const togglePaused = () => {
    const nextPaused = !effectivePaused;
    if (paused === undefined) {
      setLocalPaused(nextPaused);
    }
    onPausedChange?.(nextPaused);
  };

  const toggleWrap = (nextWrap: boolean) => {
    if (wrap === undefined) {
      setLocalWrap(nextWrap);
    }
    onWrapChange?.(nextWrap);
  };

  const updateLevels = (nextLevels: string[]) => {
    if (levels === undefined) {
      setLocalLevels(nextLevels);
    }
    onLevelsChange?.(nextLevels);
  };

  const updateSources = (nextSources: string[]) => {
    if (sources === undefined) {
      setLocalSources(nextSources);
    }
    onSourcesChange?.(nextSources);
  };

  const handleScroll = () => {
    const container = rowsContainerRef.current;
    if (!container || effectivePaused) {
      return;
    }
    const distanceToBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    setAutoScrollEnabled(distanceToBottom <= 24);
  };

  const handleCopyLogs = async () => {
    const content = visibleChunks.map(formatLogLineForExport).join('\n');
    const ok = await copyTextToClipboard(content);
    if (ok) {
      setCopied(true);
      if (copiedTimerRef.current) {
        clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadLogs = () => {
    if (globalThis.document === undefined || typeof Blob === 'undefined') {
      return;
    }
    const content = visibleChunks.map(formatLogLineForExport).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = downloadFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const copyLabel = copied
    ? (labels.copied ?? t('common.codeEditor.copied'))
    : (labels.copy ?? t('common.codeEditor.copy'));
  const downloadLabel = labels.download ?? t('common.download');
  const levelPlaceholder = labels.levelPlaceholder ?? t('common.taskLog.filterLevel');
  const sourcePlaceholder = labels.sourcePlaceholder ?? t('common.taskLog.filterSource');

  return (
    <section className="operational-primitive task-log-viewer" aria-label={String(title)}>
      <div className="operational-primitive__header">
        <div className="operational-primitive__title">{title}</div>
        <div className="operational-primitive__controls">
          <Input.Search
            value={effectiveKeyword}
            placeholder={labels.searchPlaceholder}
            onChange={updateKeyword}
            allowClear
          />
          {availableLevels.length > 0 ? (
            <Select
              mode="multiple"
              allowClear
              maxTagCount={2}
              size="small"
              className="task-log-viewer__filter"
              placeholder={levelPlaceholder}
              aria-label={levelPlaceholder}
              value={effectiveLevels}
              onChange={(next) => updateLevels(Array.isArray(next) ? next : [])}
              options={availableLevels.map((lvl) => ({ label: lvl, value: lvl }))}
            />
          ) : null}
          {availableSources.length > 0 ? (
            <Select
              mode="multiple"
              allowClear
              maxTagCount={2}
              size="small"
              className="task-log-viewer__filter"
              placeholder={sourcePlaceholder}
              aria-label={sourcePlaceholder}
              value={effectiveSources}
              onChange={(next) => updateSources(Array.isArray(next) ? next : [])}
              options={availableSources.map((src) => ({ label: src, value: src }))}
            />
          ) : null}
          <Button type={effectivePaused ? 'primary' : 'secondary'} onClick={togglePaused}>
            {effectivePaused ? labels.resume : labels.pause}
          </Button>
          {effectivePaused && bufferedCount > 0 ? (
            <Tag color="orange" size="small">
              {(labels.bufferedCount ?? t('common.taskLog.bufferedCount')).replace(
                '{count}',
                String(bufferedCount),
              )}
            </Tag>
          ) : null}
          <Button
            type="secondary"
            size="small"
            icon={copied ? <IconCheck /> : <IconCopy />}
            onClick={() => {
              void handleCopyLogs();
            }}
          >
            {copyLabel}
          </Button>
          <Button
            type="secondary"
            size="small"
            icon={<IconDownload />}
            onClick={handleDownloadLogs}
          >
            {downloadLabel}
          </Button>
          <Switch checked={effectiveWrap} onChange={toggleWrap} aria-label={labels.wrap} />
        </div>
      </div>
      {state !== 'ready' ? (
        <div className="operational-primitive__state">{labels[state]}</div>
      ) : (
        <div className="operational-primitive__body">
          <div
            ref={rowsContainerRef}
            onScroll={handleScroll}
            className={[
              'task-log-viewer__rows',
              effectiveWrap ? 'task-log-viewer__rows--wrap' : '',
              hasTimestamp ? 'task-log-viewer__rows--with-time' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {visibleChunks.map((chunk) => (
              <div className="task-log-viewer__row" key={chunk.sequence}>
                <span className="task-log-viewer__meta">#{chunk.sequence}</span>
                {hasTimestamp ? (
                  <span className="task-log-viewer__meta task-log-viewer__timestamp">
                    {chunk.timestamp ?? '-'}
                  </span>
                ) : null}
                <span className="task-log-viewer__meta">{chunk.level ?? chunk.stream ?? '-'}</span>
                <span className="task-log-viewer__content">{chunk.content}</span>
              </div>
            ))}
          </div>
          <div className="operational-primitive__state" aria-live="polite">
            {labels.showingRows.replace('{count}', String(visibleChunks.length))}
          </div>
        </div>
      )}
    </section>
  );
}
