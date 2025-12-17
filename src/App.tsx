import { useState } from 'react';
import { useCalculator } from './hooks/useCalculator';
import { useTheme } from './hooks/useTheme';
import { 
  Header, 
  TabPanel, 
  ServicePanel, 
  OverheadPanel,
  ClientPanel,
  ProjectScopePanel,
  SummaryCard, 
  GuideDrawer, 
  PrintModal 
} from './components';
import type { ActiveTab } from './types';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('services');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  
  const calculator = useCalculator();
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="pricing-app" aria-label="Freelance Pricing Console">
      <Header 
        theme={theme}
        toggleTheme={toggleTheme}
        onGuideOpen={() => setIsGuideOpen(true)}
      />

      <section className="app-layout">
        {/* Primary Column */}
        <div className="column column--primary">
          <TabPanel 
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {activeTab === 'services' && (
            <ServicePanel
              services={calculator.state.services}
              results={calculator.results}
              onUpdateService={calculator.updateService}
              onRemoveService={calculator.removeService}
              onAddService={calculator.addService}
              onResetServices={calculator.resetServices}
            />
          )}

          {activeTab === 'overheads' && (
            <OverheadPanel
              overheads={calculator.state.overheads}
              results={calculator.results}
              onUpdateOverhead={calculator.updateOverhead}
              onRemoveOverhead={calculator.removeOverhead}
              onAddOverhead={calculator.addOverhead}
              onResetOverheads={calculator.resetOverheads}
            />
          )}

          {activeTab === 'client' && (
            <ClientPanel
              client={calculator.state.client}
              onUpdateClient={calculator.updateClient}
            />
          )}

          {activeTab === 'project-scope' && (
            <ProjectScopePanel
              projectScope={calculator.state.projectScope}
              onUpdateProjectScope={calculator.updateProjectScope}
            />
          )}
        </div>

        {/* Secondary Column - Summary */}
        <div className="column column--secondary">
          <SummaryCard
            state={calculator.state}
            results={calculator.results}
            onUpdateSettings={calculator.updateSettings}
            onGenerateQuote={() => setIsPrintModalOpen(true)}
          />
        </div>
      </section>

      <GuideDrawer 
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      <PrintModal 
        isOpen={isPrintModalOpen}
        services={calculator.state.services}
        results={calculator.results}
        client={calculator.state.client}
        projectScope={calculator.state.projectScope}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </main>
  );
}

export default App;
