import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Checkbox,
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Select,
  Switch,
} from '@arco-design/web-react';
import AppButton from '../../../src/components/patterns/actions/AppButton';
import FormField from '../../../src/components/patterns/forms/FormField';
import Status from '../../../src/components/data-display/Status';
import FormModalFooter from '../../../src/components/patterns/actions/FormModalFooter';
import PageEmpty from '../../../src/components/feedback/PageEmpty';
import AsyncTaskFeedback from '../../../src/components/feedback/AsyncTaskFeedback';
import {
  AppButton as ExportedAppButton,
  AsyncTaskFeedback as ExportedAsyncTaskFeedback,
  FormField as ExportedFormField,
  FullscreenWorkbench,
  MasterDetailLayout,
  message,
  notification,
  PageHeader,
  SecondaryVerifyModal,
  StandardListPage,
  Status as ExportedStatus,
} from '../../../src/components';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'common.noData': 'No data',
        'common.noDataDesc': 'No data in current filter',
        'common.forbidden': 'Forbidden',
        'common.loadFailed': 'Load failed',
        'common.loadFailedDesc': 'Load failed desc',
        'common.retry': 'Retry',
      })[key] ?? key,
  }),
}));

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute('data-color-mode');
  document.documentElement.removeAttribute('data-pantheon-theme');
});

describe('AppButton (P3-03)', () => {
  it('renders variants/sizes and handles click', () => {
    const onClick = vi.fn();
    render(
      <AppButton variant="outline" size="sm" onClick={onClick}>
        Refresh
      </AppButton>,
    );
    const button = screen.getByRole('button', { name: 'Refresh' });
    expect(button.className).toContain('app-button--outline');
    expect(button.className).toContain('app-button--sm');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('exposes loading/disabled state and disabled reason', () => {
    const onClick = vi.fn();
    render(
      <AppButton loading disabledReason="Requires deploy permission" onClick={onClick}>
        Save
      </AppButton>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    const describedBy = button.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)?.textContent).toContain(
      'Requires deploy permission',
    );
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('supports icon-only buttons with accessible label', () => {
    render(<AppButton iconOnly aria-label="Delete row" icon={<span>×</span>} variant="danger" />);
    const button = screen.getByRole('button', { name: 'Delete row' });
    expect(button.className).toContain('app-button--icon-only');
    expect(button.textContent).not.toContain('Delete row');
  });

  it('handles disabled without reason, fullWidth and keyboard focusability', () => {
    const { rerender } = render(
      <AppButton disabled fullWidth>
        Disabled action
      </AppButton>,
    );
    const button = screen.getByRole('button', { name: 'Disabled action' });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.className).toContain('app-button--full-width');
    expect(button.getAttribute('aria-describedby')).toBeNull();
    rerender(<AppButton>Enabled action</AppButton>);
    const enabled = screen.getByRole('button', { name: 'Enabled action' });
    enabled.focus();
    expect(document.activeElement).toBe(enabled);
    expect(enabled.tabIndex).toBe(0);
    expect(enabled.getAttribute('type')).toBe('button');
  });
});

describe('FormField (P3-04)', () => {
  it('wires label, required, description, help and error states', () => {
    render(
      <FormField
        label="Hostname"
        required
        description="Unique name"
        helpText="Use lowercase"
        error="Name is required"
      >
        <input />
      </FormField>,
    );
    const input = screen.getByLabelText(/Hostname/);
    expect(input.getAttribute('aria-required')).toBe('true');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    expect(describedBy).toContain('-description');
    expect(describedBy).toContain('-error');
    expect(screen.getByText('Name is required')).toBeTruthy();
    expect(screen.getByText('Unique name')).toBeTruthy();
  });

  it('wires disabled/readonly/loading and dependency hints', () => {
    render(
      <FormField
        label="Namespace"
        disabled
        readOnly
        loading
        dependency="Depends on cluster"
        disabledReason="Disabled by policy"
      >
        <input />
      </FormField>,
    );
    const input = screen.getByLabelText('Namespace');
    expect((input as HTMLInputElement).disabled).toBe(true);
    expect(input).toHaveProperty('readOnly', true);
    expect(input.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText('Depends on cluster')).toBeTruthy();
    expect(screen.getByText('Disabled by policy')).toBeTruthy();
  });

  it('links label to a child-owned id, merges aria-describedby and avoids dangling help ids on error', () => {
    render(
      <FormField
        label="Custom id"
        helpText="Help copy"
        error="Error copy"
        description="Description copy"
      >
        <input id="child-owned-id" aria-describedby="existing-desc" />
      </FormField>,
    );
    const input = document.getElementById('child-owned-id') as HTMLInputElement;
    const label = document.querySelector('label.ds-form-field__label') as HTMLLabelElement;
    expect(label.htmlFor).toBe('child-owned-id');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    expect(describedBy).toContain('existing-desc');
    expect(describedBy).toContain('child-owned-id-description');
    expect(describedBy).toContain('child-owned-id-error');
    expect(describedBy).not.toContain('-help');
    expect(document.getElementById('child-owned-id-help')).toBeNull();
  });

  it('wraps Arco form controls for Input/Textarea/Select/DatePicker/NumberInput/Checkbox/Radio/Switch', () => {
    render(
      <div>
        <FormField label="Input label">
          <Input />
        </FormField>
        <FormField label="Textarea label" error="Invalid text">
          <Input.TextArea />
        </FormField>
        <FormField label="Select label">
          <Select />
        </FormField>
        <FormField label="Date label">
          <DatePicker />
        </FormField>
        <FormField label="Number label">
          <InputNumber />
        </FormField>
        <FormField label="Checkbox label">
          <Checkbox />
        </FormField>
        <FormField label="Radio label">
          <Radio />
        </FormField>
        <FormField label="Switch label">
          <Switch />
        </FormField>
      </div>,
    );
    expect(document.querySelectorAll('.ds-form-field')).toHaveLength(8);
    expect(document.querySelector('.ds-form-field--error')).not.toBeNull();
    expect(screen.getByLabelText('Input label')).toBeTruthy();
    expect(screen.getByText('Invalid text')).toBeTruthy();
  });
});

describe('Status (P3-05)', () => {
  it('renders every tone with visible label and variant class', () => {
    const tones = ['success', 'warning', 'error', 'info', 'neutral', 'pending', 'running'] as const;
    render(
      <div>
        {tones.map((tone) => (
          <Status key={tone} status={tone} label={`Label ${tone}`} variant="badge" />
        ))}
      </div>,
    );
    for (const tone of tones) {
      expect(screen.getByText(`Label ${tone}`)).toBeTruthy();
      expect(document.querySelector(`[data-status="${tone}"]`)).not.toBeNull();
    }
  });

  it('supports tag/dot/inline variants and keeps text alongside dot', () => {
    render(
      <>
        <Status status="success" label="Ready" variant="tag" />
        <Status status="error" label="Failed" variant="dot" showDot />
        <Status status="running" label="Running" variant="inline" showDot={false} />
      </>,
    );
    expect(screen.getByText('Ready').closest('.app-status--tag')).not.toBeNull();
    expect(screen.getByText('Failed').closest('.app-status--dot')).not.toBeNull();
    expect(screen.getByText('Running').closest('.app-status--inline')).not.toBeNull();
    expect(document.querySelector('.app-status--inline .app-status__dot')).toBeNull();
  });

  it('keeps status label text on high-contrast token and handles dark mode / responsive classes', () => {
    document.documentElement.dataset.colorMode = 'dark';
    document.documentElement.dataset.pantheonTheme = 'emerald';
    render(
      <Status
        status="success"
        label="A very long status label that should truncate"
        variant="badge"
      />,
    );
    expect(document.querySelector('.app-status__label')).not.toBeNull();
    expect(document.documentElement.getAttribute('data-color-mode')).toBe('dark');
    const statusCss = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/data-display/Status.css'),
      'utf8',
    );
    const labelBlock = statusCss.slice(statusCss.indexOf('.app-status__label'));
    expect(labelBlock).toContain('color: var(--ds-text-primary)');
    expect(statusCss).not.toMatch(/#[0-9a-fA-F]{3,8}/);
    expect(statusCss).not.toContain('!important');
  });
});

describe('AsyncTaskFeedback (P3-07)', () => {
  it('keeps accepted/running/success/failed semantically distinct', () => {
    const labels = {
      accepted: 'Accepted',
      running: 'Running',
      success: 'Success',
      failed: 'Failed',
    };
    const { rerender, container } = render(<AsyncTaskFeedback state="accepted" labels={labels} />);
    expect(container.querySelector('[data-task-state="accepted"]')).not.toBeNull();
    expect(container.querySelector('[data-status="pending"]')).not.toBeNull();
    expect(screen.getByText('Accepted')).toBeTruthy();
    rerender(<AsyncTaskFeedback state="running" labels={labels} />);
    expect(container.querySelector('[data-status="running"]')).not.toBeNull();
    rerender(<AsyncTaskFeedback state="success" labels={labels} />);
    expect(container.querySelector('[data-status="success"]')).not.toBeNull();
    rerender(<AsyncTaskFeedback state="failed" labels={labels} />);
    expect(container.querySelector('[data-status="error"]')).not.toBeNull();
  });
});

describe('Modal footer and feedback (P3-06 / P3-07)', () => {
  it('routes confirm/cancel/loading/disabled/errorSummary through unified FormModalFooter', () => {
    const onCancel = vi.fn();
    const onSubmit = vi.fn();
    const { rerender } = render(
      <FormModalFooter
        onCancel={onCancel}
        onSubmit={onSubmit}
        loading
        submitText="Submit"
        errorSummary="Correct the missing owner field"
      />,
    );
    const submit = screen.getByRole('button', { name: /Submit|SubmitBar/ });
    expect((submit as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole('alert').textContent).toContain('Correct the missing owner field');
    const cancel = screen.getByRole('button', { name: /Cancel|common.cancel/i });
    fireEvent.click(cancel);
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
    rerender(
      <FormModalFooter
        onCancel={onCancel}
        onSubmit={onSubmit}
        submitDisabled
        submitText="Submit"
      />,
    );
    expect(
      (screen.getByRole('button', { name: /Submit|SubmitBar/ }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it('distinguishes empty reasons and renders recovery action', () => {
    const { rerender, container } = render(
      <PageEmpty reason="permission" action={<button type="button">Request access</button>} />,
    );
    expect(container.querySelector('[data-empty-reason="permission"]')).not.toBeNull();
    expect(screen.getByText('Forbidden')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Request access' })).toBeTruthy();
    rerender(<PageEmpty reason="filtered" />);
    expect(container.querySelector('[data-empty-reason="filtered"]')).not.toBeNull();
    expect(screen.getByText('No data in current filter')).toBeTruthy();
    rerender(<PageEmpty reason="initial" />);
    expect(screen.getByText('No data')).toBeTruthy();
  });

  it('exposes stable root component exports (P3-08)', () => {
    expect(ExportedAppButton).toBe(AppButton);
    expect(ExportedFormField).toBe(FormField);
    expect(ExportedStatus).toBe(Status);
    expect(ExportedAsyncTaskFeedback).toBe(AsyncTaskFeedback);
    expect(SecondaryVerifyModal).toBeTruthy();
    expect(typeof message.success).toBe('function');
    expect(typeof notification.success).toBe('function');
    expect(PageHeader).toBeTruthy();
    expect(StandardListPage).toBeTruthy();
    expect(MasterDetailLayout).toBeTruthy();
    expect(FullscreenWorkbench).toBeTruthy();
  });

  it('keeps new component CSS token-only with no hardcoded colors or !important', () => {
    for (const file of [
      'src/components/patterns/actions/app-button.css',
      'src/components/patterns/forms/form-field.css',
      'src/components/data-display/Status.css',
      'src/components/feedback/feedback.css',
    ]) {
      const css = fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');
      expect(css, file).not.toMatch(/#[0-9a-fA-F]{3,8}/);
      expect(css, file).not.toMatch(/\brgba?\(/);
      expect(css, file).not.toContain('!important');
    }
  });
});
