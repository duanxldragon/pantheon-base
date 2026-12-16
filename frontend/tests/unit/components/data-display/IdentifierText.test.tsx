import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import IdentifierText from '../../../../src/components/data-display/IdentifierText';

afterEach(() => {
  cleanup();
});

describe('IdentifierText', () => {
  it('renders monospace identifier text with truncation class', () => {
    const { container } = render(<IdentifierText value="550e8400-e29b-41d4-a716-446655440000" />);
    const text = container.querySelector('.identifier-text');
    expect(text).not.toBeNull();
    expect(text?.className).toContain('ds-id');
    expect(screen.getByText('550e8400-e29b-41d4-a716-446655440000')).toBeTruthy();
  });

  it('renders a dash fallback without copy action for empty values', () => {
    const { container } = render(<IdentifierText value={null} />);
    expect(screen.getByText('-')).toBeTruthy();
    expect(container.querySelector('.arco-typography-operation-copy')).toBeNull();
  });

  it('can disable copy action', () => {
    const { container } = render(<IdentifierText value="v1.2.3" copyable={false} />);
    expect(container.querySelector('.arco-typography-operation-copy')).toBeNull();
    expect(screen.getByText('v1.2.3')).toBeTruthy();
  });
});
