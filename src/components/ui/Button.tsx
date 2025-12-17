import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'tonal' | 'text' | 'icon';
  color?: 'primary' | 'secondary';
  children: ReactNode;
}

export const Button = ({ 
  variant = 'filled', 
  color = 'primary', 
  className = '', 
  children, 
  ...props 
}: ButtonProps) => {
  const baseClass = {
    filled: 'filled-button',
    tonal: 'tonal-button', 
    text: 'text-button',
    icon: 'icon-button'
  }[variant];
  
  const colorClass = color === 'secondary' ? `${baseClass}--secondary` : '';
  const classes = [baseClass, colorClass, className].filter(Boolean).join(' ');
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};