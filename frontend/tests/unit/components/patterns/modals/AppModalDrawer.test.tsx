import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AppModal from '../../../../../src/components/patterns/modals/AppModal';
import AppDrawer from '../../../../../src/components/patterns/modals/AppDrawer';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'common.confirm': 'Confirm',
        'common.cancel': 'Cancel',
      })[key] ?? key,
  }),
}));

function mockMatchMedia(matches: boolean) {
  const listeners = new Set<() => void>();
  const mql = {
    matches,
    media: '(max-width: 768px)',
    onchange: null,
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    addListener: (listener: () => void) => listeners.add(listener),
    removeListener: (listener: () => void) => listeners.delete(listener),
    dispatchEvent: () => true,
  };
  Object.defineProperty(globalThis, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockReturnValue(mql),
  });
  return mql;
}

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

describe('AppModal / AppDrawer responsive behavior (P2-08)', () => {
  it('renders full-width page-style modal on mobile viewport', () => {
    mockMatchMedia(true);
    render(
      <AppModal visible title="Edit service" onCancel={vi.fn()}>
        <div>content</div>
      </AppModal>,
    );
    const dialog = document.querySelector('.app-dialog') as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.className).toContain('app-dialog--mobile-fullscreen');
    expect(dialog?.style.width).toBe('100vw');
  });

  it('keeps bounded width on desktop viewport', () => {
    mockMatchMedia(false);
    render(
      <AppModal visible title="Edit service" onCancel={vi.fn()} size="sm">
        <div>content</div>
      </AppModal>,
    );
    const dialog = document.querySelector('.app-dialog') as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.className).not.toContain('app-dialog--mobile-fullscreen');
    expect(dialog?.style.width).toContain('560px');
    expect(dialog?.style.width).toContain('100vw');
  });

  it('renders drawer with viewport-bounded width', () => {
    render(
      <AppDrawer visible size="lg" title="Details" onCancel={vi.fn()}>
        <div>drawer content</div>
      </AppDrawer>,
    );
    const drawer = document.querySelector('.app-drawer') as HTMLElement | null;
    expect(drawer).not.toBeNull();
    expect(drawer?.style.width).toBe('min(100vw, 860px)');
  });

  it('supports Escape-to-close and exposes an accessible dialog', () => {
    const onCancel = vi.fn();
    render(
      <AppModal visible title="Edit service" onCancel={onCancel}>
        <div>content</div>
      </AppModal>,
    );
    expect(document.querySelector('[role="dialog"]')).not.toBeNull();
    const modal = document.querySelector('.arco-modal') as HTMLElement;
    fireEvent.keyDown(modal, { key: 'Escape' });
    expect(onCancel).toHaveBeenCalled();
  });

  it('guards close with a confirmation dialog when closeConfirm is enabled', async () => {
    const onCancel = vi.fn();
    render(
      <AppModal
        visible
        title="Edit service"
        onCancel={onCancel}
        closeConfirm
        closeConfirmTitle="Discard changes?"
        closeConfirmContent="Unsaved changes will be lost"
        closeConfirmOkText="Discard"
        closeConfirmCancelText="Keep editing"
      >
        <div>content</div>
      </AppModal>,
    );
    const closeIcon = document.querySelector('.arco-modal-close-icon') as HTMLElement | null;
    expect(closeIcon).not.toBeNull();
    fireEvent.click(closeIcon!);
    await waitFor(() => expect(screen.getByText('Discard changes?')).toBeTruthy());
    expect(onCancel).not.toHaveBeenCalled();
    const discard = screen.getByRole('button', { name: 'Discard' });
    fireEvent.click(discard);
    await waitFor(() => expect(onCancel).toHaveBeenCalledTimes(1));
  });
});
