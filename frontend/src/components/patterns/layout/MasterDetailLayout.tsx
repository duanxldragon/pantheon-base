import React, { useCallback, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import PageEmpty from '../../feedback/PageEmpty';
import PageError from '../../feedback/PageError';
import PageLoading from '../../feedback/PageLoading';
import './layout.css';

export type MasterDetailKey = string | number;

export interface MasterDetailRenderArgs {
  selectedKey: MasterDetailKey | null;
  select: (key: MasterDetailKey) => void;
}

export interface MasterDetailLayoutProps {
  /** Master navigation/tree. Use a render prop to wire selection into items. */
  master: ReactNode | ((args: MasterDetailRenderArgs) => ReactNode);
  detail: ReactNode;
  masterTitle?: ReactNode;
  detailTitle?: ReactNode;
  /** Controlled selection. Omit to use defaultSelectedKey/select(). */
  selectedKey?: MasterDetailKey | null;
  defaultSelectedKey?: MasterDetailKey | null;
  onSelectionChange?: (key: MasterDetailKey | null) => void;
  onBack?: () => void;
  /** Empty-selection placeholder on the detail side. */
  emptyDetail?: ReactNode;
  loadingDetail?: boolean;
  errorDetail?: ReactNode;
  onRetryDetail?: () => void;
  /** Independent master-side states (P2-05). */
  loadingMaster?: boolean;
  errorMaster?: ReactNode;
  onRetryMaster?: () => void;
  emptyMaster?: ReactNode;
  masterHasItems?: boolean;
  masterWidth?: number | string;
  backLabel?: ReactNode;
  className?: string;
  /** Accessible label for the master region. */
  masterAriaLabel?: string;
  /** Accessible label for the detail region. */
  detailAriaLabel?: string;
}

/**
 * MasterDetailLayout (P2-05): reusable left navigation/tree + right detail.
 * Keeps the current selection, exposes empty/loading/error states, and swaps
 * panes on narrow viewports (<=768px) with a back action returning to master.
 */
const MasterDetailLayout: React.FC<MasterDetailLayoutProps> = ({
  master,
  detail,
  masterTitle,
  detailTitle,
  selectedKey,
  defaultSelectedKey = null,
  onSelectionChange,
  onBack,
  emptyDetail,
  loadingDetail = false,
  errorDetail,
  onRetryDetail,
  loadingMaster = false,
  errorMaster,
  onRetryMaster,
  emptyMaster,
  masterHasItems = true,
  masterWidth,
  backLabel,
  className,
  masterAriaLabel,
  detailAriaLabel,
}) => {
  const { t } = useTranslation();
  const controlled = selectedKey !== undefined;
  const [internalKey, setInternalKey] = useState<MasterDetailKey | null>(defaultSelectedKey);
  const activeKey = controlled ? (selectedKey ?? null) : internalKey;
  const hasSelection = activeKey !== null;

  const select = useCallback(
    (key: MasterDetailKey) => {
      if (!controlled) setInternalKey(key);
      onSelectionChange?.(key);
    },
    [controlled, onSelectionChange],
  );

  const handleBack = useCallback(() => {
    onBack?.();
    if (!controlled) setInternalKey(null);
    onSelectionChange?.(null);
  }, [controlled, onBack, onSelectionChange]);

  const renderedMaster =
    typeof master === 'function' ? master({ selectedKey: activeKey, select }) : master;

  let masterBody: ReactNode = renderedMaster;
  if (loadingMaster) {
    masterBody = <PageLoading />;
  } else if (errorMaster) {
    masterBody = (
      <PageError
        description={typeof errorMaster === 'boolean' ? undefined : errorMaster}
        onRetry={onRetryMaster}
      />
    );
  } else if (!masterHasItems && emptyMaster) {
    masterBody = emptyMaster;
  }

  const detailStyle =
    masterWidth !== undefined
      ? ({
          '--ds-master-detail-master-width':
            typeof masterWidth === 'number' ? `${masterWidth}px` : masterWidth,
        } as React.CSSProperties)
      : undefined;

  let detailBody: ReactNode;
  if (!hasSelection) {
    detailBody = emptyDetail ?? <PageEmpty description={t('common.noData')} />;
  } else if (loadingDetail) {
    detailBody = <PageLoading />;
  } else if (errorDetail) {
    detailBody = (
      <PageError
        description={typeof errorDetail === 'boolean' ? undefined : errorDetail}
        onRetry={onRetryDetail}
      />
    );
  } else {
    detailBody = detail;
  }

  return (
    <div
      className={[
        'ds-master-detail',
        hasSelection ? 'ds-master-detail--has-selection' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={detailStyle}
    >
      <section className="ds-master-detail__master" aria-label={masterAriaLabel}>
        {masterTitle ? (
          <div className="ds-master-detail__master-head">
            <h2 className="ds-master-detail__master-title">{masterTitle}</h2>
          </div>
        ) : null}
        <div className="ds-master-detail__master-body">{masterBody}</div>
      </section>
      <section className="ds-master-detail__detail" aria-label={detailAriaLabel}>
        <div className="ds-master-detail__detail-head">
          <button type="button" className="ds-master-detail__back" onClick={handleBack}>
            {backLabel ?? t('common.back')}
          </button>
          {detailTitle ? <h2 className="ds-master-detail__detail-title">{detailTitle}</h2> : null}
        </div>
        <div className="ds-master-detail__detail-body">{detailBody}</div>
      </section>
    </div>
  );
};

export default MasterDetailLayout;
