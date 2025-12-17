import { ThemeToggle } from './utils';
import { Button } from './ui';
import type { Theme } from '../types';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  onGuideOpen: () => void;
}

export const Header = ({ theme, toggleTheme, onGuideOpen }: HeaderProps) => {
  return (
    <header className="app-header">
      <div className="app-header__titles">
        <h1>Freelance Pricing Console</h1>
        <p>Model services, overhead, buffer, and margin into a repeatable project price.</p>
      </div>

      <div className="app-header__actions">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        
        <Button 
          variant="tonal"
          onClick={onGuideOpen}
        >
          How it works
        </Button>
      </div>
    </header>
  );
};