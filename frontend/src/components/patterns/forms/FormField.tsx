import React, { useId, type ReactNode } from 'react';
import './form-field.css';

export interface FormFieldProps {
  label: ReactNode;
  /** Optional explicit control id; otherwise FormField generates one and clones the child. */
  id?: string;
  required?: boolean;
  description?: ReactNode;
  helpText?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  /** Dependency hint (e.g. "Enabled when ...") shown under the control. */
  dependency?: ReactNode;
  /** Shown when disabled so users understand why (P3-02). */
  disabledReason?: ReactNode;
  /** Forwarded to the child control when the control has no placeholder. */
  placeholder?: string;
  className?: string;
  children: ReactNode;
}

type ControlProps = Record<string, unknown>;

/**
 * P3-04 unified form field contract: label, required, description, help,
 * validation error, disabled/readonly, loading, dependency and accessible
 * aria wiring. Works with Arco controls or native inputs.
 */
const FormField: React.FC<FormFieldProps> = ({
  label,
  id,
  required = false,
  description,
  helpText,
  error,
  disabled = false,
  readOnly = false,
  loading = false,
  dependency,
  disabledReason,
  placeholder,
  className,
  children,
}) => {
  const generatedId = useId();
  const childProps = React.isValidElement(children) ? (children.props as ControlProps) : null;
  const childId = typeof childProps?.id === 'string' ? childProps.id : undefined;
  const controlId = id ?? childId ?? generatedId;
  const descriptionId = `${controlId}-description`;
  const helpId = `${controlId}-help`;
  const dependencyId = `${controlId}-dependency`;
  const errorId = `${controlId}-error`;
  const reasonId = `${controlId}-disabled-reason`;
  const helpVisible = Boolean(helpText) && !error;
  const describedBy = [
    description ? descriptionId : null,
    helpVisible ? helpId : null,
    dependency ? dependencyId : null,
    error ? errorId : null,
    disabled && disabledReason ? reasonId : null,
  ]
    .filter(Boolean)
    .join(' ');

  let control: ReactNode = children;
  if (React.isValidElement(children) && childProps) {
    const nextProps: ControlProps = {
      // Explicit FormField id wins over a child-owned id so label htmlFor and
      // the control id always stay in sync.
      id: controlId,
    };
    if (required) nextProps['aria-required'] = true;
    if (error) nextProps['aria-invalid'] = true;
    const mergedDescribedBy = [childProps['aria-describedby'], describedBy]
      .filter(Boolean)
      .join(' ');
    if (mergedDescribedBy) nextProps['aria-describedby'] = mergedDescribedBy;
    if (disabled) nextProps.disabled = true;
    if (readOnly) nextProps.readOnly = true;
    if (loading) nextProps['aria-busy'] = true;
    if (placeholder !== undefined && childProps.placeholder === undefined) {
      nextProps.placeholder = placeholder;
    }
    control = React.cloneElement(children as React.ReactElement<ControlProps>, nextProps);
  }

  return (
    <div
      className={[
        'ds-form-field',
        error ? 'ds-form-field--error' : '',
        disabled ? 'ds-form-field--disabled' : '',
        loading ? 'ds-form-field--loading' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-field-state={error ? 'error' : disabled ? 'disabled' : loading ? 'loading' : 'default'}
    >
      <label className="ds-form-field__label" htmlFor={controlId}>
        <span className="ds-form-field__label-text">{label}</span>
        {required ? (
          <span className="ds-form-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {description ? (
        <div id={descriptionId} className="ds-form-field__description">
          {description}
        </div>
      ) : null}
      <div className="ds-form-field__control">
        {control}
        {loading ? <span className="ds-form-field__spinner" aria-hidden="true" /> : null}
      </div>
      {helpVisible ? (
        <div id={helpId} className="ds-form-field__help">
          {helpText}
        </div>
      ) : null}
      {dependency ? (
        <div id={dependencyId} className="ds-form-field__dependency">
          {dependency}
        </div>
      ) : null}
      {disabled && disabledReason ? (
        <div id={reasonId} className="ds-form-field__reason">
          {disabledReason}
        </div>
      ) : null}
      {error ? (
        <div id={errorId} className="ds-form-field__error" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default FormField;
