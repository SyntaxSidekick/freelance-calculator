import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <input className={className} {...props} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
};