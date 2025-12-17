import { InlineInput } from './forms';
import { Button } from './ui';
import type { CalculationState, CalculationResults } from '../types';

interface SummaryCardProps {
  state: CalculationState;
  results: CalculationResults;
  onUpdateSettings: (updates: Partial<CalculationState>) => void;
  onGenerateQuote: () => void;
}

export const SummaryCard = ({ state, results, onUpdateSettings, onGenerateQuote }: SummaryCardProps) => {
  return (
    <div className="summary-card">
      <header className="summary-card__header">
        <h2>Pricing Summary</h2>
        <p>Review costs, margins, and final client price.</p>
      </header>

      <section className="summary-section summary-section--inputs">
        <InlineInput
          label="Overhead markup"
          type="number" 
          value={state.overheadMarkup}
          onChange={(e) => onUpdateSettings({ overheadMarkup: parseFloat(e.target.value) || 0 })}
        />
        <InlineInput
          label="Project buffer"
          type="number" 
          value={state.buffer}
          onChange={(e) => onUpdateSettings({ buffer: parseFloat(e.target.value) || 0 })}
        />
        <InlineInput
          label="Desired profit"
          type="number" 
          value={state.profit}
          onChange={(e) => onUpdateSettings({ profit: parseFloat(e.target.value) || 0 })}
        />
      </section>

      <div className="summary-divider"></div>

      <section className="summary-section summary-section--meta">
        <div className="summary-row">
          <span>Services</span>
          <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.serviceTotal)}</strong>
        </div>
        <div className="summary-row">
          <span>Overhead charge</span>
          <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.overheadCharge)}</strong>
        </div>
        <div className="summary-row">
          <span>Buffer amount</span>
          <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.bufferAmount)}</strong>
        </div>
        <div className="summary-row">
          <span>Profit amount</span>
          <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.profitAmount)}</strong>
        </div>
      </section>

      <div className="summary-callout">
        <div className="summary-callout__label">Final Quote</div>
        <div className="summary-callout__value">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.grandTotal)}
        </div>
      </div>

      <div className="summary-actions">
        <Button 
          color="secondary"
          onClick={onGenerateQuote}
        >
          Generate Quote
        </Button>
      </div>
    </div>
  );
};