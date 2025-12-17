import React, { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn, createVariants } from '../../../utils/cn';
import './Input.css';

const inputVariants = createVariants('ds-input', {
  variant: {
    filled: 'ds-input--filled',
    outlined: 'ds-input--outlined'
  },
  size: {
    sm: 'ds-input--sm',
    md: 'ds-input--md',
    lg: 'ds-input--lg'
  },
  state: {
    error: 'ds-input--error',
    success: 'ds-input--success',
    disabled: 'ds-input--disabled'
  }
});

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Input variant style */
  variant?: 'filled' | 'outlined';
  
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Error state */
  error?: boolean;
  
  /** Success state */
  success?: boolean;
  
  /** Label text */
  label?: string;
  
  /** Helper text */
  helperText?: string;
  
  /** Error message */
  errorMessage?: string;
  
  /** Left icon or element */
  startAdornment?: React.ReactNode;
  
  /** Right icon or element */
  endAdornment?: React.ReactNode;
  
  /** Full width input */
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      error = false,
      success = false,
      disabled = false,
      label,
      helperText,
      errorMessage,
      startAdornment,
      endAdornment,
      fullWidth = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const helperTextId = `${inputId}-helper`;
    const errorTextId = `${inputId}-error`;
    
    const hasError = error || Boolean(errorMessage);
    
    return (
      <div 
        className={cn(
          'ds-input-wrapper',
          fullWidth && 'ds-input-wrapper--full-width',
          disabled && 'ds-input-wrapper--disabled'
        )}
      >
        {label && (
          <label className="ds-input__label" htmlFor={inputId}>
            {label}
          </label>
        )}
        
        <div className="ds-input__container">
          {startAdornment && (
            <div className="ds-input__start-adornment">
              {startAdornment}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={inputVariants({
              variant,
              size,
              state: hasError ? 'error' : success ? 'success' : disabled ? 'disabled' : undefined,
              className: cn(
                startAdornment && 'ds-input--with-start-adornment',
                endAdornment && 'ds-input--with-end-adornment',
                className
              )
            })}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={cn(
              helperText && helperTextId,
              errorMessage && errorTextId
            )}
            {...props}
          />
          
          {endAdornment && (
            <div className="ds-input__end-adornment">
              {endAdornment}
            </div>
          )}
        </div>
        
        {(helperText || errorMessage) && (
          <div className="ds-input__helper-text">
            {errorMessage ? (
              <span 
                id={errorTextId}
                className="ds-input__error-message"
                role="alert"
              >
                {errorMessage}
              </span>
            ) : helperText ? (
              <span id={helperTextId} className="ds-input__helper">
                {helperText}
              </span>
            ) : null}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';