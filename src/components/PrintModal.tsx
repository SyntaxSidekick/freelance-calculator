import { Button } from './ui';
import type { ServiceItem, CalculationResults, ClientInfo, ProjectScope } from '../types';

interface PrintModalProps {
  isOpen: boolean;
  services: ServiceItem[];
  results: CalculationResults;
  client: ClientInfo;
  projectScope: ProjectScope;
  onClose: () => void;
}

export const PrintModal = ({ isOpen, services, results, client, projectScope, onClose }: PrintModalProps) => {
  if (!isOpen) return null;

  const formatDate = () => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date());
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const calculateTimeEstimate = (hours: number) => {
    const days = Math.ceil(hours / 8); // Convert hours to days (8hrs/day)
    const weeks = Math.ceil(days / 5); // Convert days to weeks (5 days/week)
    
    if (weeks === 1) {
      return '1 week';
    } else {
      return `${weeks} weeks`;
    }
  };

  const subtotal = services.reduce((sum, service) => sum + (service.rate * service.hours), 0);
  const hasValidClient = client?.name?.trim() || client?.email?.trim() || client?.phone?.trim() || client?.address?.trim();
  const hasValidScope = projectScope?.content?.trim();

  return (
    <>
      <div 
        className="modal-overlay is-open"
        onClick={onClose}
      ></div>
      <div className="print-modal is-open">
        <header className="print-modal__header no-print">
          <div className="print-modal__title-block">
            <h2>Project Quote Preview</h2>
            <p>Review your quote before printing</p>
          </div>
          <Button 
            variant="icon"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </Button>
        </header>
        
        <div className="print-modal__body">
          {/* Print Header */}
          <div className="print-header">
            <div className="print-header__company">
              <h1>Freelance Project Quote</h1>
              <p className="print-header__date">Date: {formatDate()}</p>
            </div>
          </div>
          {/* Client Information Section */}
          {hasValidClient && (
            <div className="print-section client-info">
              <h2>Client Information</h2>
              <div className="client-details">
                {client.name?.trim() && (
                  <div className="client-field">
                    <span className="field-label">Client Name:</span>
                    <span className="field-value">{client.name}</span>
                  </div>
                )}
                {client.email?.trim() && (
                  <div className="client-field">
                    <span className="field-label">Email:</span>
                    <span className="field-value">{client.email}</span>
                  </div>
                )}
                {client.phone?.trim() && (
                  <div className="client-field">
                    <span className="field-label">Phone:</span>
                    <span className="field-value">{client.phone}</span>
                  </div>
                )}
                {client.address?.trim() && (
                  <div className="client-field">
                    <span className="field-label">Address:</span>
                    <span className="field-value">{client.address}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Project Scope Section */}
          {hasValidScope && (
            <div className="print-section project-scope">
              <h2>Project Scope & Requirements</h2>
              <div className="scope-content">
                <div 
                  dangerouslySetInnerHTML={{ __html: projectScope.content }}
                  style={{ direction: 'ltr', textAlign: 'left' }}
                />
              </div>
            </div>
          )}

          {/* Services & Pricing Section */}
          <div className="print-section services-pricing">
            <h2>Services & Pricing Breakdown</h2>
            
            {services.length > 0 ? (
              <>
                <div className="services-table">
                  <div className="table-header">
                    <div className="col-service">Service</div>
                    <div className="col-timeline">Timeline</div>
                    <div className="col-total">Cost</div>
                  </div>
                  
                  {services.map((service, index) => (
                    <div key={service.id} className={`table-row ${index % 2 === 0 ? 'even' : 'odd'}`}>
                      <div className="col-service">
                        <div className="service-name">{service.name || `Service ${index + 1}`}</div>
                        {service.description && (
                          <div className="service-description">{service.description}</div>
                        )}
                      </div>
                      <div className="col-timeline">{calculateTimeEstimate(service.hours)}</div>
                      <div className="col-total">{formatCurrency(service.rate * service.hours)}</div>
                    </div>
                  ))}
                </div>

                <div className="pricing-summary">
                  <div className="summary-row subtotal">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  
                  {results.overheadAmount > 0 && (
                    <div className="summary-row overhead">
                      <span>Overhead ({((results.overheadAmount / subtotal) * 100).toFixed(1)}%):</span>
                      <span>{formatCurrency(results.overheadAmount)}</span>
                    </div>
                  )}
                  
                  <div className="summary-row total">
                    <span>Total Project Cost:</span>
                    <span>{formatCurrency(results.grandTotal)}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="no-services">
                <p>No services have been added to this quote.</p>
              </div>
            )}
          </div>

          {/* Footer Notes */}
          <div className="print-section quote-footer">
            <div className="quote-notes">
              <h3>Terms & Notes</h3>
              <ul>
                <li>This quote is valid for 30 days from the date above</li>
                <li>Payment terms: 50% deposit required to begin work</li>
                <li>Final payment due upon project completion</li>
                <li>Scope changes may result in additional charges</li>
              </ul>
            </div>
            
            <div className="quote-signature">
              <div className="signature-line">
                <span>Freelancer Signature</span>
                <div className="signature-space"></div>
                <span>Date</span>
              </div>
            </div>
          </div>
        </div>
        
        <footer className="print-modal__footer no-print">
          <div className="footer-actions">
            <Button variant="text" onClick={onClose}>
              Close
            </Button>
            <Button variant="filled" onClick={() => window.print()}>
              Print Quote
            </Button>
          </div>
        </footer>
      </div>
    </>
  );
};