import { ServiceRow } from './ServiceRow';
import { Button } from './ui';
import type { ServiceItem, CalculationResults } from '../types';

interface ServicePanelProps {
  services: ServiceItem[];
  results: CalculationResults;
  onUpdateService: (id: string, updates: Partial<ServiceItem>) => void;
  onRemoveService: (id: string) => void;
  onAddService: () => void;
  onResetServices: () => void;
}

export const ServicePanel = ({ 
  services, 
  results, 
  onUpdateService, 
  onRemoveService, 
  onAddService, 
  onResetServices 
}: ServicePanelProps) => {
  return (
    <section className="panel is-active" aria-label="Services">
      <header className="panel__header">
        <h2>Services</h2>
        <p>Define billable work by rate and hours. Think in clear project phases.</p>
      </header>

      <div className="line-items">
        {services.map(service => (
          <ServiceRow
            key={service.id}
            service={service}
            onUpdate={onUpdateService}
            onRemove={onRemoveService}
          />
        ))}
      </div>

      <footer className="panel__footer">
        <div className="panel__footer-left">
          <Button onClick={onAddService}>
            + Add service
          </Button>
          <Button 
            variant="text"
            onClick={onResetServices}
          >
            Reset
          </Button>
        </div>

        <div className="panel__footer-right">
          <div className="meta-row">
            <span>Billable hours</span>
            <strong>{results.totalHours}</strong>
          </div>
          <div className="meta-row">
            <span>Services total</span>
            <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(results.serviceTotal)}</strong>
          </div>
        </div>
      </footer>
    </section>
  );
};