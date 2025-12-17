import { Input } from './forms';
import { CurrencyDisplay, RemoveButton } from './ui';
import type { ServiceItem } from '../types';

interface ServiceRowProps {
  service: ServiceItem;
  onUpdate: (id: string, updates: Partial<ServiceItem>) => void;
  onRemove: (id: string) => void;
}

export const ServiceRow = ({ service, onUpdate, onRemove }: ServiceRowProps) => {
  return (
    <div className="item-row">
      <div className="item-row__top">
        <label className="field-label">Service</label>
        <input
          className="service-name"
          placeholder="Service name"
          value={service.name}
          onChange={(e) => onUpdate(service.id, { name: e.target.value })}
          aria-label="Service name"
        />
      </div>

      <div className="item-row__bottom">
        <Input
          label="Hourly rate"
          className="service-rate"
          type="number"
          value={service.rate || ''}
          onChange={(e) => onUpdate(service.id, { rate: parseFloat(e.target.value) || 0 })}
          aria-label="Hourly rate"
        />

        <Input
          label="Hours"
          className="service-hours"
          type="number"
          value={service.hours || ''}
          onChange={(e) => onUpdate(service.id, { hours: parseFloat(e.target.value) || 0 })}
          aria-label="Hours"
        />

        <div className="field">
          <label className="field-label">Total</label>
          <CurrencyDisplay 
            amount={service.rate * service.hours}
            className="service-total"
          />
        </div>

        <RemoveButton 
          onRemove={() => onRemove(service.id)}
          ariaLabel="Remove service"
        />
      </div>
    </div>
  );
};