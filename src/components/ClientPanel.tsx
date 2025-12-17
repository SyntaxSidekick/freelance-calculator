import { Input } from './forms';
import { Button } from './ui';
import type { ClientInfo } from '../types';

interface ClientPanelProps {
  client: ClientInfo;
  onUpdateClient: (updates: Partial<ClientInfo>) => void;
}

export const ClientPanel = ({ client, onUpdateClient }: ClientPanelProps) => {
  const resetClient = () => {
    onUpdateClient({
      name: '',
      address: '',
      email: '',
      phone: ''
    });
  };

  return (
    <section className="panel is-active" aria-label="Client Information">
      <header className="panel__header">
        <h2>Client Information</h2>
        <p>Enter your client's contact details for the quote.</p>
      </header>

      <div className="line-items">
        <div className="item-row">
          <div className="item-row__top">
            <Input
              label="Client Name"
              className="service-name"
              placeholder="Enter client name"
              value={client.name}
              onChange={(e) => onUpdateClient({ name: e.target.value })}
              fullWidth
            />
          </div>
        </div>

        <div className="item-row">
          <div className="item-row__top">
            <Input
              label="Client Address"
              className="service-name"
              placeholder="Enter client address"
              value={client.address}
              onChange={(e) => onUpdateClient({ address: e.target.value })}
              fullWidth
            />
          </div>
        </div>

        <div className="item-row">
          <div className="item-row__bottom">
            <Input
              label="Email Address"
              className="service-rate"
              type="email"
              placeholder="client@company.com"
              value={client.email}
              onChange={(e) => onUpdateClient({ email: e.target.value })}
            />

            <Input
              label="Phone Number"
              className="service-hours"
              type="tel"
              placeholder="(555) 123-4567"
              value={client.phone}
              onChange={(e) => onUpdateClient({ phone: e.target.value })}
            />
          </div>
        </div>
      </div>

      <footer className="panel__footer">
        <div className="panel__footer-left">
          <Button 
            variant="text"
            onClick={resetClient}
          >
            Clear All
          </Button>
        </div>
      </footer>
    </section>
  );
};