import { OverheadRow } from './OverheadRow';
import { Button } from './ui';
import type { OverheadItem, CalculationResults } from '../types';

interface OverheadPanelProps {
  overheads: OverheadItem[];
  results: CalculationResults;
  onUpdateOverhead: (id: string, updates: Partial<OverheadItem>) => void;
  onRemoveOverhead: (id: string) => void;
  onAddOverhead: () => void;
  onResetOverheads: () => void;
}

export const OverheadPanel = ({ 
  overheads, 
  results, 
  onUpdateOverhead, 
  onRemoveOverhead, 
  onAddOverhead, 
  onResetOverheads 
}: OverheadPanelProps) => {
  return (
    <section className="panel is-active" aria-label="Overheads">
      <header className="panel__header">
        <h2>Overheads</h2>
        <p>Capture project-related expenses (tools, subscriptions, admin, tax buffer).</p>
      </header>

      <div className="line-items">
        {overheads.map(overhead => (
          <OverheadRow
            key={overhead.id}
            overhead={overhead}
            onUpdate={onUpdateOverhead}
            onRemove={onRemoveOverhead}
          />
        ))}
      </div>

      <footer className="panel__footer">
        <div className="panel__footer-left">
          <Button onClick={onAddOverhead}>
            + Add overhead
          </Button>
          <Button 
            variant="text"
            onClick={onResetOverheads}
          >
            Reset
          </Button>
        </div>

        <div className="panel__footer-right">
          <div className="meta-row">
            <span>Raw overheads</span>
            <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.overheadRaw)}</strong>
          </div>
        </div>
      </footer>
    </section>
  );
};