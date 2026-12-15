import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import './layout.css';

export type SplitWorkspaceSide = 'start' | 'end';

export interface SplitWorkspacePane {
  key: string;
  title?: ReactNode;
  content: ReactNode;
  defaultWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  /** Defaults to true. When false the pane cannot be collapsed. */
  collapsible?: boolean;
}

export interface SplitWorkspaceLayoutState {
  widths: Record<SplitWorkspaceSide, number>;
  collapsed: Record<SplitWorkspaceSide, boolean>;
}

export interface SplitWorkspaceLabels {
  collapse: string;
  expand: string;
  resize: string;
}

export interface SplitWorkspaceProps {
  /** Left configuration/navigation pane. */
  start?: SplitWorkspacePane;
  /** Center editor/preview (required). */
  main: ReactNode;
  /** Right inspector/preview pane. */
  end?: SplitWorkspacePane;
  /** Persist widths/collapsed state across mounts. */
  storageKey?: string;
  minMainWidth?: number;
  /** Localized labels supplied by the caller (no hard-coded UI copy). */
  labels: SplitWorkspaceLabels;
  onLayoutChange?: (state: SplitWorkspaceLayoutState) => void;
  className?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function finiteWidth(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function paneLimits(side: SplitWorkspaceSide, pane?: SplitWorkspacePane) {
  const defaultWidth = pane?.defaultWidth ?? (side === 'start' ? 280 : 320);
  const minWidth = pane?.minWidth ?? 200;
  const maxWidth = pane?.maxWidth ?? 560;
  return { defaultWidth: clamp(defaultWidth, minWidth, maxWidth), minWidth, maxWidth };
}

function readStoredLayout(storageKey?: string): Partial<SplitWorkspaceLayoutState> | null {
  if (!storageKey || typeof globalThis.localStorage === 'undefined') return null;
  try {
    const raw = globalThis.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SplitWorkspaceLayoutState>;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * SplitWorkspace (P2-06): two/three-pane configuration/editor/preview layout
 * built on the existing split workspace patterns, with resizable splitters,
 * collapse/show controls, min/max bounds and optional localStorage restore.
 */
const SplitWorkspace: React.FC<SplitWorkspaceProps> = ({
  start,
  main,
  end,
  storageKey,
  minMainWidth = 320,
  labels,
  onLayoutChange,
  className,
}) => {
  const [widths, setWidths] = useState<Record<SplitWorkspaceSide, number>>(() => {
    const stored = readStoredLayout(storageKey)?.widths;
    const storedStart = finiteWidth(stored?.start);
    const storedEnd = finiteWidth(stored?.end);
    return {
      start: clamp(
        storedStart ?? paneLimits('start', start).defaultWidth,
        paneLimits('start', start).minWidth,
        paneLimits('start', start).maxWidth,
      ),
      end: clamp(
        storedEnd ?? paneLimits('end', end).defaultWidth,
        paneLimits('end', end).minWidth,
        paneLimits('end', end).maxWidth,
      ),
    };
  });
  const [collapsed, setCollapsed] = useState<Record<SplitWorkspaceSide, boolean>>(() => {
    const stored = readStoredLayout(storageKey)?.collapsed;
    return {
      start: Boolean(stored?.start) && start?.collapsible !== false,
      end: Boolean(stored?.end) && end?.collapsible !== false,
    };
  });

  useEffect(() => {
    if (!storageKey || typeof globalThis.localStorage === 'undefined') return;
    try {
      globalThis.localStorage.setItem(storageKey, JSON.stringify({ widths, collapsed }));
    } catch {
      // Ignore storage quota/private-mode failures; layout remains usable.
    }
  }, [storageKey, widths, collapsed]);

  const onLayoutChangeRef = useRef(onLayoutChange);
  useEffect(() => {
    onLayoutChangeRef.current = onLayoutChange;
  }, [onLayoutChange]);

  useEffect(() => {
    onLayoutChangeRef.current?.({ widths, collapsed });
  }, [widths, collapsed]);

  const resizeCleanupRef = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      resizeCleanupRef.current?.();
    },
    [],
  );

  const resizeTo = useCallback(
    (side: SplitWorkspaceSide, nextWidth: number) => {
      const limits = paneLimits(side, side === 'start' ? start : end);
      setWidths((current) => ({
        ...current,
        [side]: clamp(nextWidth, limits.minWidth, limits.maxWidth),
      }));
    },
    [start, end],
  );

  const beginResize = (side: SplitWorkspaceSide, event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    resizeCleanupRef.current?.();
    const target = event.currentTarget;
    const pointerId = event.pointerId;
    try {
      target.setPointerCapture?.(pointerId);
    } catch {
      // Pointer capture is best-effort (unsupported in some test environments).
    }
    const startX = event.clientX;
    const initialWidth = widths[side];
    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const delta = side === 'start' ? moveEvent.clientX - startX : startX - moveEvent.clientX;
      resizeTo(side, initialWidth + delta);
    };
    const cleanup = () => {
      globalThis.removeEventListener('pointermove', onMove);
      globalThis.removeEventListener('pointerup', cleanup);
      globalThis.removeEventListener('pointercancel', cleanup);
      globalThis.removeEventListener('blur', cleanup);
      try {
        target.releasePointerCapture?.(pointerId);
      } catch {
        // Pointer capture may not be active.
      }
      if (resizeCleanupRef.current === cleanup) resizeCleanupRef.current = null;
    };
    globalThis.addEventListener('pointermove', onMove);
    globalThis.addEventListener('pointerup', cleanup);
    globalThis.addEventListener('pointercancel', cleanup);
    globalThis.addEventListener('blur', cleanup);
    resizeCleanupRef.current = cleanup;
  };

  const handleSeparatorKeyDown = (
    side: SplitWorkspaceSide,
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = event.shiftKey ? 32 : 16;
    const direction = side === 'start' ? 1 : -1;
    const delta = event.key === 'ArrowRight' ? step : -step;
    resizeTo(side, widths[side] + delta * direction);
  };

  const toggleCollapsed = (side: SplitWorkspaceSide) => {
    setCollapsed((current) => ({ ...current, [side]: !current[side] }));
  };

  const renderPane = (side: SplitWorkspaceSide, pane: SplitWorkspacePane | undefined) => {
    if (!pane) return null;
    const isCollapsed = collapsed[side];
    const width = widths[side];
    const collapsible = pane.collapsible !== false;
    const paneLabel = typeof pane.title === 'string' ? pane.title : pane.key;

    if (isCollapsed) {
      return (
        <aside
          className={`ds-split-workspace__collapsed-rail ds-split-workspace__collapsed-rail--${side}`}
          data-pane-collapsed={pane.key}
        >
          <button
            type="button"
            className="ds-split-workspace__toggle"
            aria-label={labels.expand}
            onClick={() => toggleCollapsed(side)}
          >
            {side === 'start' ? '»' : '«'}
          </button>
        </aside>
      );
    }

    return (
      <>
        <aside
          className={`ds-split-workspace__pane ds-split-workspace__pane--${side}`}
          style={{ '--ds-split-pane-width': `${width}px` } as React.CSSProperties}
          aria-label={paneLabel}
          data-pane={pane.key}
        >
          {pane.title || collapsible ? (
            <div className="ds-split-workspace__pane-head">
              <div className="ds-split-workspace__pane-title">{pane.title ?? pane.key}</div>
              {collapsible ? (
                <button
                  type="button"
                  className="ds-split-workspace__toggle"
                  aria-label={labels.collapse}
                  onClick={() => toggleCollapsed(side)}
                >
                  {side === 'start' ? '«' : '»'}
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="ds-split-workspace__pane-body">{pane.content}</div>
        </aside>
        <div
          className="ds-split-workspace__splitter"
          role="separator"
          aria-orientation="vertical"
          aria-label={labels.resize}
          aria-valuemin={paneLimits(side, pane).minWidth}
          aria-valuemax={paneLimits(side, pane).maxWidth}
          aria-valuenow={Math.round(width)}
          tabIndex={0}
          onPointerDown={(event) => beginResize(side, event)}
          onKeyDown={(event) => handleSeparatorKeyDown(side, event)}
        />
      </>
    );
  };

  return (
    <div
      className={['ds-split-workspace', className].filter(Boolean).join(' ')}
      style={
        { '--ds-split-main-min-width': `${Math.max(minMainWidth, 0)}px` } as React.CSSProperties
      }
    >
      {renderPane('start', start)}
      <main className="ds-split-workspace__main">{main}</main>
      {renderPane('end', end)}
    </div>
  );
};

export default SplitWorkspace;
