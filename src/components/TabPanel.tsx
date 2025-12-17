import type { ActiveTab } from '../types';

interface TabPanelProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const TabPanel = ({ activeTab, onTabChange }: TabPanelProps) => {
  return (
    <div className="panel-tabs" role="tablist">
      <button 
        className={`panel-tabs__button ${activeTab === 'services' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => onTabChange('services')}
      >
        Services
      </button>
      <button 
        className={`panel-tabs__button ${activeTab === 'overheads' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => onTabChange('overheads')}
      >
        Overheads
      </button>
      <button 
        className={`panel-tabs__button ${activeTab === 'client' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => onTabChange('client')}
      >
        Client
      </button>
      <button 
        className={`panel-tabs__button ${activeTab === 'project-scope' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => onTabChange('project-scope')}
      >
        Project Scope
      </button>
    </div>
  );
};