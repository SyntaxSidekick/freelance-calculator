import React, { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn, createVariants } from '../../../utils/cn';
import './Button.css';

const buttonVariants = createVariants('ds-button', {
  variant: {
    filled: 'ds-button--filled',
    tonal: 'ds-button--tonal',
    outlined: 'ds-button--outlined',
    text: 'ds-button--text',
    icon: 'ds-button--icon'
  },
  size: {
    sm: 'ds-button--sm',
    md: 'ds-button--md',
    lg: 'ds-button--lg'
  },
  color: {
    primary: 'ds-button--primary',
    secondary: 'ds-button--secondary',
    success: 'ds-button--success',
    warning: 'ds-button--warning',
    error: 'ds-button--error'
  },
  state: {
    loading: 'ds-button--loading',
    disabled: 'ds-button--disabled'
  }
});

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** Button variant style */
  variant?: 'filled' | 'tonal' | 'outlined' | 'text' | 'icon';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Button color theme */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  
  /** Loading state */
  loading?: boolean;
  
  /** Icon to display before text */
  startIcon?: ReactNode;
  
  /** Icon to display after text */
  endIcon?: ReactNode;
  
  /** Button content */
  children?: ReactNode;
  
  /** Full width button */
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'filled',
      size = 'md',
      color = 'primary',
      loading = false,
      disabled = false,
      startIcon,
      endIcon,
      children,
      fullWidth = false,
      className,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    
    return (
      <button
        ref={ref}
        className={buttonVariants({
          variant,
          size,
          color,
          state: loading ? 'loading' : isDisabled ? 'disabled' : undefined,
          className: cn(fullWidth && 'ds-button--full-width', className)
        })}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        {...props}
      >
        {loading && (
          <span className="ds-button__spinner" aria-hidden="true">
            ⟳
          </span>
        )}
        {startIcon && !loading && (
          <span className="ds-button__start-icon" aria-hidden="true">
            {startIcon}
          </span>
        )}
        {children && (
          <span className="ds-button__text">
            {children}
          </span>
        )}
        {endIcon && !loading && (
          <span className="ds-button__end-icon" aria-hidden="true">
            {endIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';