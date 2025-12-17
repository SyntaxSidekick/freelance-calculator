import { CurrencyDisplay, RemoveButton } from './ui';
import type { OverheadItem } from '../types';

interface OverheadRowProps {
  overhead: OverheadItem;
  onUpdate: (id: string, updates: Partial<OverheadItem>) => void;
  onRemove: (id: string) => void;
}

export const OverheadRow = ({ overhead, onUpdate, onRemove }: OverheadRowProps) => {
  return (
    <div className="item-row">
      <div className="item-row__top">
        <input 
          className="over-label" 
          placeholder="Overhead (e.g. Tools, Admin)" 
          value={overhead.label}
          onChange={(e) => onUpdate(overhead.id, { label: e.target.value })}
        />
      </div>
      <div className="item-row__bottom">
        <input 
          className="over-amount" 
          type="number" 
          placeholder="Amount" 
          value={overhead.amount || ''}
          onChange={(e) => onUpdate(overhead.id, { amount: parseFloat(e.target.value) || 0 })}
        />
        <CurrencyDisplay 
          amount={overhead.amount}
          className="over-total"
        />
        <RemoveButton 
          onRemove={() => onRemove(overhead.id)}
          ariaLabel="Remove overhead"
        />
      </div>
    </div>
  );
};