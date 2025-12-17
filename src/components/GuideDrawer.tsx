import { Button } from './ui';

interface GuideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideDrawer = ({ isOpen, onClose }: GuideDrawerProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="guide-overlay is-open"
        onClick={onClose}
      ></div>
      <aside className="guide-drawer is-open">
        <header className="guide-drawer__header">
          <h2>How it works</h2>
          <Button 
            variant="icon"
            onClick={onClose}
            aria-label="Close guide"
          >
            ×
          </Button>
        </header>
        <div className="guide-drawer__body">
          <section>
            <h3>Services</h3>
            <p>Add each billable service or project phase. Set realistic hourly rates and time estimates.</p>
          </section>
          <section>
            <h3>Overheads</h3>
            <p>Include project-specific expenses like software subscriptions, tools, or administrative costs.</p>
          </section>
          <section>
            <h3>Markup & Buffer</h3>
            <p>Apply overhead markup to cover business costs, plus a project buffer for unexpected work.</p>
          </section>
          <section>
            <h3>Profit Margin</h3>
            <p>Set your desired profit percentage on top of all costs to ensure sustainable pricing.</p>
          </section>
        </div>
      </aside>
    </>
  );
};