interface CurrencyDisplayProps {
  amount: number;
  className?: string;
}

export const CurrencyDisplay = ({ amount, className = '' }: CurrencyDisplayProps) => {
  const formatted = new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD' 
  }).format(amount);
  
  return (
    <input
      className={className}
      disabled
      value={formatted}
      readOnly
    />
  );
};