import type { InputHTMLAttributes } from 'react';

interface InlineInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const InlineInput = ({ label, ...props }: InlineInputProps) => {
  return (
    <div className="inline-input">
      <label>{label}</label>
      <input {...props} />
    </div>
  );
};