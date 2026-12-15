import React, { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FormField from '../../../../../src/components/patterns/forms/FormField';
import FormGrid from '../../../../../src/components/patterns/forms/FormGrid';
import FormChangeSummary from '../../../../../src/components/patterns/forms/FormChangeSummary';
import SubmitBar from '../../../../../src/components/patterns/actions/SubmitBar';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'common.cancel': 'Cancel',
        'common.save': 'Save',
        'common.noData': 'No data',
        'common.detail': 'Details',
      })[key] ?? key,
  }),
}));

afterEach(() => {
  cleanup();
});

/** Minimal composition example proving dependency + validation + submit guard. */
function DemoSecureForm({
  onSubmit,
}: {
  onSubmit: (value: { mode: string; secret: string }) => void;
}) {
  const [mode, setMode] = useState('basic');
  const [secret, setSecret] = useState('');
  const secretRequired = mode === 'secure';
  const error = secretRequired && !secret ? 'Secret is required in secure mode' : undefined;
  const invalid = Boolean(error);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!invalid) onSubmit({ mode, secret });
      }}
    >
      <FormGrid columns={2}>
        <FormField label="Mode">
          <select aria-label="Mode" value={mode} onChange={(event) => setMode(event.target.value)}>
            <option value="basic">Basic</option>
            <option value="secure">Secure</option>
          </select>
        </FormField>
        <FormField
          label="Secret"
          required={secretRequired}
          disabled={!secretRequired}
          dependency={secretRequired ? 'Required in secure mode' : 'Disabled in basic mode'}
          error={error}
        >
          <input
            aria-label="Secret"
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
          />
        </FormField>
      </FormGrid>
      <FormChangeSummary
        title="Changes"
        beforeLabel="Before"
        afterLabel="After"
        items={[{ key: 'mode', label: 'Mode', before: 'basic', after: mode }]}
      />
      <SubmitBar
        submitText="Save"
        submitDisabled={invalid}
        errorSummary={error}
        status={invalid ? 'error' : 'idle'}
        onSubmit={() => onSubmit({ mode, secret })}
      />
    </form>
  );
}

describe('Phase 4 form composition (P4-06 / P4-08)', () => {
  it('drives field dependency, validation error and submit guard in a real composition', () => {
    const onSubmit = vi.fn();
    render(<DemoSecureForm onSubmit={onSubmit} />);

    const secret = screen.getByLabelText('Secret');
    expect((secret as HTMLInputElement).disabled).toBe(true);
    expect(screen.getByText('Disabled in basic mode')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Save' }).hasAttribute('disabled')).toBe(false);

    fireEvent.change(screen.getByLabelText('Mode'), { target: { value: 'secure' } });
    expect((secret as HTMLInputElement).disabled).toBe(false);
    expect(screen.getByText('Required in secure mode')).toBeTruthy();
    expect(secret.getAttribute('aria-invalid')).toBe('true');
    expect(
      screen
        .getAllByRole('alert')
        .some((node) => (node.textContent ?? '').includes('Secret is required in secure mode')),
    ).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.change(secret, { target: { value: 's3cret' } });
    expect(secret.getAttribute('aria-invalid')).toBeNull();
    expect(screen.getByRole('button', { name: 'Save' }).hasAttribute('disabled')).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledWith({ mode: 'secure', secret: 's3cret' });
  });
});
