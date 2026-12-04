import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Tag } from '@arco-design/web-react';
import { IconCheck, IconCopy } from '@arco-design/web-react/icon';
import { useTranslation } from 'react-i18next';
import {
  copyTextToClipboard,
  validateCodeSyntax,
  type CodeEditorLanguage,
} from './codeHelpers';
import './operational.css';

export interface CodeEditorLabels {
  copy?: string;
  copied?: string;
  valid?: string;
  invalidSyntax?: string;
}

export interface CodeEditorProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  language?: CodeEditorLanguage;
  readOnly?: boolean;
  height?: number | string;
  minHeight?: number | string;
  maxHeight?: number | string;
  showCopy?: boolean;
  validate?: boolean;
  ariaLabel?: string;
  placeholder?: string;
  className?: string;
  labels?: CodeEditorLabels;
}

function isJsdomEnvironment() {
  return typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);
}

function readIsDarkMode() {
  return globalThis.document !== undefined && document.documentElement.dataset.colorMode === 'dark';
}

interface CodeMirrorRuntimeHandle {
  updateDoc: (nextValue: string) => void;
  updateTheme: (isDark: boolean) => void;
  updateReadOnly: (readOnly: boolean) => void;
  destroy: () => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  defaultValue = '',
  onChange,
  language = 'text',
  readOnly = false,
  height = 240,
  minHeight,
  maxHeight,
  showCopy = true,
  validate = true,
  ariaLabel,
  placeholder,
  className,
  labels,
}) => {
  const { t } = useTranslation();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isUncontrolled = value === undefined;
  const currentValue = value ?? internalValue;
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(readIsDarkMode);
  const [cmMounted, setCmMounted] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const cmRef = useRef<CodeMirrorRuntimeHandle | null>(null);
  const onChangeRef = useRef(onChange);
  const valueRef = useRef(currentValue);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    valueRef.current = currentValue;
  }, [currentValue]);

  useEffect(() => {
    if (globalThis.document === undefined || typeof MutationObserver === 'undefined') {
      return undefined;
    }
    const observer = new MutationObserver(() => {
      setIsDark(readIsDarkMode());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-color-mode'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) {
        clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleFallbackChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const next = event.target.value;
      if (isUncontrolled) {
        setInternalValue(next);
      }
      onChangeRef.current?.(next);
    },
    [isUncontrolled],
  );

  useEffect(() => {
    if (isJsdomEnvironment() || !hostRef.current) {
      return undefined;
    }

    let cancelled = false;

    const mountCodeMirror = async () => {
      try {
        const [cmState, cmView, cmLanguage, langExt] = await Promise.all([
          import('@codemirror/state'),
          import('@codemirror/view'),
          import('@codemirror/language'),
          language === 'json'
            ? import('@codemirror/lang-json').then((mod) => mod.json())
            : language === 'yaml'
              ? import('@codemirror/lang-yaml').then((mod) => mod.yaml())
              : Promise.resolve([]),
        ]);

        if (cancelled || !hostRef.current) {
          return;
        }

        const themeCompartment = new cmState.Compartment();
        const readOnlyCompartment = new cmState.Compartment();

        const buildTheme = (dark: boolean) =>
          cmView.EditorView.theme(
            {
              '&': {
                backgroundColor: 'var(--panel-muted)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                height: '100%',
              },
              '.cm-scroller': {
                fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace",
                lineHeight: '1.6',
                overflow: 'auto',
              },
              '.cm-gutters': {
                backgroundColor: 'var(--panel-bg-solid)',
                color: 'var(--text-tertiary)',
                borderRight: '1px solid var(--panel-border)',
              },
              '.cm-activeLineGutter, .cm-activeLine': {
                backgroundColor: 'color-mix(in srgb, var(--brand-primary) 6%, transparent)',
              },
              '&.cm-focused': {
                outline: 'none',
              },
            },
            { dark },
          );

        const state = cmState.EditorState.create({
          doc: valueRef.current,
          extensions: [
            cmView.lineNumbers(),
            cmView.highlightActiveLineGutter(),
            cmView.highlightActiveLine(),
            cmView.EditorView.lineWrapping,
            cmLanguage.syntaxHighlighting(cmLanguage.defaultHighlightStyle, { fallback: true }),
            langExt,
            themeCompartment.of(buildTheme(readIsDarkMode())),
            readOnlyCompartment.of([
              cmState.EditorState.readOnly.of(readOnly),
              cmView.EditorView.editable.of(!readOnly),
            ]),
            cmView.EditorView.updateListener.of((update) => {
              if (!update.docChanged) {
                return;
              }
              const nextDoc = update.state.doc.toString();
              if (nextDoc !== valueRef.current) {
                valueRef.current = nextDoc;
                if (isUncontrolled) {
                  setInternalValue(nextDoc);
                }
                onChangeRef.current?.(nextDoc);
              }
            }),
          ],
        });

        hostRef.current.innerHTML = '';
        const view = new cmView.EditorView({
          state,
          parent: hostRef.current,
        });

        cmRef.current = {
          updateDoc: (nextValue: string) => {
            const currentDoc = view.state.doc.toString();
            if (currentDoc !== nextValue) {
              view.dispatch({
                changes: { from: 0, to: currentDoc.length, insert: nextValue },
              });
            }
          },
          updateTheme: (dark: boolean) => {
            view.dispatch({
              effects: themeCompartment.reconfigure(buildTheme(dark)),
            });
          },
          updateReadOnly: (nextReadOnly: boolean) => {
            view.dispatch({
              effects: readOnlyCompartment.reconfigure([
                cmState.EditorState.readOnly.of(nextReadOnly),
                cmView.EditorView.editable.of(!nextReadOnly),
              ]),
            });
          },
          destroy: () => {
            view.destroy();
          },
        };
        setCmMounted(true);
      } catch {
        setCmMounted(false);
      }
    };

    void mountCodeMirror();

    return () => {
      cancelled = true;
      cmRef.current?.destroy();
      cmRef.current = null;
      setCmMounted(false);
    };
  }, [isUncontrolled, language, readOnly]);

  useEffect(() => {
    cmRef.current?.updateDoc(currentValue);
  }, [currentValue]);

  useEffect(() => {
    cmRef.current?.updateTheme(isDark);
  }, [isDark]);

  useEffect(() => {
    cmRef.current?.updateReadOnly(readOnly);
  }, [readOnly]);

  const validation = useMemo(() => {
    if (!validate || language === 'text') {
      return { valid: true };
    }
    return validateCodeSyntax(currentValue, language);
  }, [currentValue, language, validate]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(currentValue);
    if (ok) {
      setCopied(true);
      if (copiedTimerRef.current) {
        clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  const resolvedHeight = typeof height === 'number' ? `${height}px` : height;
  const resolvedMinHeight = typeof minHeight === 'number' ? `${minHeight}px` : minHeight;
  const resolvedMaxHeight = typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight;

  const copyLabel = copied
    ? (labels?.copied ?? t('common.codeEditor.copied'))
    : (labels?.copy ?? t('common.codeEditor.copy'));
  const showValidationBadge = validate && language !== 'text' && currentValue.trim().length > 0;
  const resolvedAriaLabel = ariaLabel ?? t('common.codeEditor.ariaLabel');

  return (
    <div
      className={['code-editor', className].filter(Boolean).join(' ')}
      data-language={language}
      data-color-mode={isDark ? 'dark' : 'light'}
    >
      <div className="code-editor__toolbar">
        <div className="code-editor__meta">
          <Tag size="small">{language.toUpperCase()}</Tag>
          {showValidationBadge ? (
            <Tag size="small" color={validation.valid ? 'green' : 'red'}>
              {validation.valid
                ? (labels?.valid ?? t('common.codeEditor.syntaxValid'))
                : `${labels?.invalidSyntax ?? t('common.codeEditor.syntaxInvalid')}${validation.detail ? ` (${validation.detail})` : ''}`}
            </Tag>
          ) : null}
        </div>
        {showCopy ? (
          <Button
            type="text"
            size="mini"
            icon={copied ? <IconCheck /> : <IconCopy />}
            onClick={() => {
              void handleCopy();
            }}
          >
            {copyLabel}
          </Button>
        ) : null}
      </div>
      <div
        className="code-editor__surface"
        style={{
          height: resolvedHeight,
          minHeight: resolvedMinHeight,
          maxHeight: resolvedMaxHeight,
        }}
      >
        <div
          ref={hostRef}
          className="code-editor__cm-host"
          style={{ display: cmMounted ? 'block' : 'none' }}
        />
        {!cmMounted ? (
          <textarea
            className="code-editor__fallback"
            value={currentValue}
            readOnly={readOnly}
            placeholder={placeholder}
            aria-label={resolvedAriaLabel}
            spellCheck={false}
            onChange={handleFallbackChange}
          />
        ) : null}
      </div>
    </div>
  );
};

export default CodeEditor;
