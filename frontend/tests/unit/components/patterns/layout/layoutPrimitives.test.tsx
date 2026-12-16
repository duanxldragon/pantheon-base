import React, { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PageContainer from '../../../../../src/components/patterns/layout/PageContainer';
import PageHeader from '../../../../../src/components/patterns/layout/PageHeader';
import StandardListPage from '../../../../../src/components/patterns/layout/StandardListPage';
import DetailPage, {
  DetailSection,
} from '../../../../../src/components/patterns/layout/DetailPage';
import MasterDetailLayout from '../../../../../src/components/patterns/layout/MasterDetailLayout';
import SplitWorkspace from '../../../../../src/components/patterns/layout/SplitWorkspace';
import FullscreenWorkbench from '../../../../../src/components/patterns/layout/FullscreenWorkbench';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'common.back': 'Back',
        'common.search': 'Search and filters',
        'common.noData': 'No data',
      })[key] ?? key,
  }),
}));

afterEach(() => {
  cleanup();
  globalThis.localStorage?.clear();
  document.body.removeAttribute('data-pantheon-workbench-open');
  document.body.style.overflow = '';
});

describe('PageContainer and PageHeader (P2-02/P2-03)', () => {
  it('applies width pattern classes', () => {
    const { rerender, container } = render(<PageContainer>content</PageContainer>);
    expect(container.querySelector('.page-container--width-fluid')).not.toBeNull();
    rerender(<PageContainer width="narrow">content</PageContainer>);
    expect(container.querySelector('.page-container--width-narrow')).not.toBeNull();
    rerender(<PageContainer width="workbench">content</PageContainer>);
    expect(container.querySelector('.page-container--width-workbench')).not.toBeNull();
  });

  it('renders identity header with status and actions', () => {
    render(
      <PageHeader
        title="Resource detail"
        description="Description"
        eyebrow="CMDB"
        status={<span>Running</span>}
        actions={<button type="button">Edit</button>}
        headingLevel="h2"
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Resource detail' })).toBeTruthy();
    expect(screen.getByText('Running')).toBeTruthy();
    expect(screen.getByText('Description')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Edit' })).toBeTruthy();
    expect(screen.getByText('CMDB')).toBeTruthy();
  });
});

describe('StandardListPage (P2-03)', () => {
  it('renders header, search toolbar, action bar and content', () => {
    render(
      <StandardListPage
        title="Hosts"
        primaryActions={<button type="button">Create</button>}
        secondaryActions={<button type="button">Import</button>}
        searchToolbar={<input aria-label="search" />}
        batchActions={<button type="button">Delete selected</button>}
        actions={<button type="button">Refresh</button>}
      >
        <div data-testid="table">table</div>
      </StandardListPage>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Hosts' })).toBeTruthy();
    expect(screen.getByRole('search', { name: 'Search and filters' })).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Create' }).closest('.ds-list-page__primary-actions'),
    ).not.toBeNull();
    expect(
      screen.getByRole('button', { name: 'Import' }).closest('.ds-list-page__secondary-actions'),
    ).not.toBeNull();
    expect(
      screen
        .getByRole('button', { name: 'Delete selected' })
        .closest('.ds-list-page__batch-actions'),
    ).not.toBeNull();
    expect(
      screen.getByRole('button', { name: 'Refresh' }).closest('.ds-list-page__actions'),
    ).not.toBeNull();
    expect(screen.getByTestId('table')).toBeTruthy();
  });

  it('unifies loading, empty, error and forbidden states', () => {
    const { rerender, container } = render(<StandardListPage title="Hosts" loading />);
    expect(container.querySelector('.page-loading')).not.toBeNull();
    rerender(<StandardListPage title="Hosts" empty emptyDescription="No hosts" />);
    expect(screen.getByText('No hosts')).toBeTruthy();
    rerender(<StandardListPage title="Hosts" error="Load failed" onRetry={vi.fn()} />);
    expect(screen.getByText('Load failed')).toBeTruthy();
    rerender(
      <MemoryRouter>
        <StandardListPage title="Hosts" forbidden />
      </MemoryRouter>,
    );
    expect(container.querySelector('.page-forbidden, .arco-result')).not.toBeNull();
  });
});

describe('DetailPage (P2-04)', () => {
  it('renders header status, summary, sections and activity', () => {
    render(
      <DetailPage
        title="host-01"
        status={<span>Healthy</span>}
        summary={<div data-testid="summary">summary</div>}
        activity={<div data-testid="activity">activity</div>}
      >
        <DetailSection title="Configuration" description="Basic settings">
          <div data-testid="section-body">body</div>
        </DetailSection>
      </DetailPage>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'host-01' })).toBeTruthy();
    expect(screen.getByText('Healthy')).toBeTruthy();
    expect(screen.getByTestId('summary')).toBeTruthy();
    expect(screen.getByTestId('activity')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Configuration' })).toBeTruthy();
    expect(screen.getByTestId('section-body')).toBeTruthy();
    expect(screen.getByText('Basic settings')).toBeTruthy();
  });
});

describe('MasterDetailLayout (P2-05)', () => {
  it('shows empty selection placeholder and renders detail after selecting', () => {
    const onSelectionChange = vi.fn();
    render(
      <MasterDetailLayout
        masterTitle="Catalog"
        master={({ select }) => (
          <button type="button" onClick={() => select('svc-1')}>
            Service A
          </button>
        )}
        detail={<div>Service detail</div>}
        emptyDetail={<div>Select a service</div>}
        onSelectionChange={onSelectionChange}
      />,
    );
    expect(screen.getByText('Select a service')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Service A' }));
    expect(onSelectionChange).toHaveBeenCalledWith('svc-1');
    expect(screen.getByText('Service detail')).toBeTruthy();
  });

  it('supports controlled selection, loading/error and back navigation', () => {
    const onBack = vi.fn();
    const onSelectionChange = vi.fn();
    const { rerender } = render(
      <MasterDetailLayout
        master={<div>tree</div>}
        detail={<div>detail</div>}
        selectedKey="1"
        loadingDetail
        onBack={onBack}
        onSelectionChange={onSelectionChange}
      />,
    );
    expect(document.querySelector('.page-loading')).not.toBeNull();
    rerender(
      <MasterDetailLayout
        master={<div>tree</div>}
        detail={<div>detail</div>}
        selectedKey="1"
        errorDetail="Boom"
        onRetryDetail={vi.fn()}
        onBack={onBack}
        onSelectionChange={onSelectionChange}
      />,
    );
    expect(screen.getByText('Boom')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onSelectionChange).toHaveBeenCalledWith(null);
  });

  it('supports independent master loading/error/empty states', () => {
    const { rerender, container } = render(
      <MasterDetailLayout
        master={<div>tree</div>}
        detail={<div>detail</div>}
        selectedKey="1"
        loadingMaster
      />,
    );
    expect(container.querySelector('.page-loading')).not.toBeNull();
    rerender(
      <MasterDetailLayout
        master={<div>tree</div>}
        detail={<div>detail</div>}
        selectedKey="1"
        errorMaster="Master failed"
        masterHasItems={false}
      />,
    );
    expect(screen.getByText('Master failed')).toBeTruthy();
  });
});

describe('SplitWorkspace (P2-06)', () => {
  const labels = { collapse: 'Collapse pane', expand: 'Expand pane', resize: 'Resize pane' };

  it('renders two/three panes and supports collapse/expand', () => {
    render(
      <SplitWorkspace
        labels={labels}
        start={{
          key: 'tree',
          title: 'Config',
          content: <div>left content</div>,
          defaultWidth: 240,
        }}
        main={<div>editor</div>}
        end={{
          key: 'inspector',
          title: 'Properties',
          content: <div>right content</div>,
          defaultWidth: 300,
        }}
      />,
    );
    expect(screen.getByText('left content')).toBeTruthy();
    expect(screen.getByText('editor')).toBeTruthy();
    expect(screen.getByText('right content')).toBeTruthy();
    const collapseButtons = screen.getAllByRole('button', { name: 'Collapse pane' });
    fireEvent.click(collapseButtons[0]);
    expect(screen.queryByText('left content')).toBeNull();
    const expandButton = screen.getByRole('button', { name: 'Expand pane' });
    fireEvent.click(expandButton);
    expect(screen.getByText('left content')).toBeTruthy();
  });

  it('resizes with keyboard, applies minMainWidth and restores layout from storage', () => {
    const onLayoutChange = vi.fn();
    const { unmount } = render(
      <SplitWorkspace
        labels={labels}
        storageKey="test-split-layout"
        minMainWidth={360}
        start={{
          key: 'left',
          content: <div>left</div>,
          defaultWidth: 280,
          minWidth: 200,
          maxWidth: 400,
        }}
        main={<div>main</div>}
        onLayoutChange={onLayoutChange}
      />,
    );
    const root = document.querySelector('.ds-split-workspace') as HTMLElement;
    expect(root.style.getPropertyValue('--ds-split-main-min-width')).toBe('360px');
    const separator = screen.getByRole('separator', { name: 'Resize pane' });
    expect(separator.getAttribute('aria-valuenow')).toBe('280');
    fireEvent.keyDown(separator, { key: 'ArrowRight' });
    expect(separator.getAttribute('aria-valuenow')).toBe('296');
    expect(globalThis.localStorage.getItem('test-split-layout')).toContain('296');
    expect(onLayoutChange).toHaveBeenCalled();
    unmount();

    render(
      <SplitWorkspace
        labels={labels}
        storageKey="test-split-layout"
        start={{
          key: 'left',
          content: <div>left</div>,
          defaultWidth: 280,
          minWidth: 200,
          maxWidth: 400,
        }}
        main={<div>main</div>}
      />,
    );
    expect(
      screen.getByRole('separator', { name: 'Resize pane' }).getAttribute('aria-valuenow'),
    ).toBe('296');
  });

  it('clamps persisted/corrupted widths and limits', () => {
    globalThis.localStorage.setItem(
      'test-split-corrupt',
      JSON.stringify({ widths: { start: 'bad', end: 9999 }, collapsed: { start: true } }),
    );
    render(
      <SplitWorkspace
        labels={labels}
        storageKey="test-split-corrupt"
        start={{
          key: 'left',
          content: <div>left</div>,
          defaultWidth: 280,
          minWidth: 200,
          maxWidth: 400,
        }}
        main={<div>main</div>}
        end={{
          key: 'right',
          content: <div>right</div>,
          defaultWidth: 300,
          minWidth: 200,
          maxWidth: 360,
        }}
      />,
    );
    expect(screen.getByRole('button', { name: 'Expand pane' })).toBeTruthy();
    const separators = screen.getAllByRole('separator', { name: 'Resize pane' });
    expect(separators[separators.length - 1].getAttribute('aria-valuenow')).toBe('360');
  });
});

describe('FullscreenWorkbench (P2-07)', () => {
  it('renders portal dialog with toolbar, hides shell via body attribute, toggles fullscreen and exits', () => {
    const onOpenChange = vi.fn();
    const onExit = vi.fn();
    render(
      <FullscreenWorkbench
        open
        onOpenChange={onOpenChange}
        onExit={onExit}
        title="Deploy editor"
        exitLabel="Exit workbench"
        fullscreenLabel="Fullscreen"
        exitFullscreenLabel="Exit fullscreen"
        toolbar={<button type="button">Save</button>}
      >
        <div>Workbench content</div>
      </FullscreenWorkbench>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Deploy editor' });
    expect(dialog.className).toContain('ds-fullscreen-workbench--fullscreen');
    expect(document.body.getAttribute('data-pantheon-workbench-open')).toBe('true');
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy();
    expect(screen.getByText('Workbench content')).toBeTruthy();

    const toggle = screen.getByRole('button', { name: 'Exit fullscreen' });
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Fullscreen' }).getAttribute('aria-pressed')).toBe(
      'false',
    );
    expect(screen.getByRole('dialog').className).not.toContain(
      'ds-fullscreen-workbench--fullscreen',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Exit workbench' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape when enabled and traps Tab focus inside the dialog', () => {
    const onOpenChange = vi.fn();
    render(
      <FullscreenWorkbench
        open
        onOpenChange={onOpenChange}
        title="Workbench"
        exitLabel="Exit workbench"
        fullscreenLabel="Fullscreen"
        exitFullscreenLabel="Exit fullscreen"
        toolbar={<button type="button">Toolbar action</button>}
      >
        <button type="button">Body action</button>
      </FullscreenWorkbench>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Workbench' });
    const buttons = screen.getAllByRole('button');
    (buttons[buttons.length - 1] as HTMLElement).focus();
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(document.activeElement).toBe(buttons[0]);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('closes on browser back (popstate) and does not close when Escape is default-prevented', () => {
    const onOpenChange = vi.fn();
    render(
      <FullscreenWorkbench
        open
        onOpenChange={onOpenChange}
        title="Workbench"
        exitLabel="Exit workbench"
        fullscreenLabel="Fullscreen"
        exitFullscreenLabel="Exit fullscreen"
      >
        <div>Body</div>
      </FullscreenWorkbench>,
    );
    const prevented = new KeyboardEvent('keydown', {
      key: 'Escape',
      cancelable: true,
      bubbles: true,
    });
    prevented.preventDefault();
    window.dispatchEvent(prevented);
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent(window, new PopStateEvent('popstate'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('preserves host context while toggling open state', () => {
    function Host() {
      const [open, setOpen] = useState(false);
      const [selection, setSelection] = useState('A');
      return (
        <div>
          <button type="button" onClick={() => setSelection('B')}>
            Change selection
          </button>
          <button type="button" onClick={() => setOpen(true)}>
            Open workbench
          </button>
          <output>{selection}</output>
          <FullscreenWorkbench
            open={open}
            onOpenChange={setOpen}
            title="Workbench"
            exitLabel="Exit workbench"
            fullscreenLabel="Fullscreen"
            exitFullscreenLabel="Exit fullscreen"
          >
            <div>Editing {selection}</div>
          </FullscreenWorkbench>
        </div>
      );
    }
    render(<Host />);
    fireEvent.click(screen.getByRole('button', { name: 'Change selection' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open workbench' }));
    expect(screen.getByText('Editing B')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Exit workbench' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText('B')).toBeTruthy();
  });
});
