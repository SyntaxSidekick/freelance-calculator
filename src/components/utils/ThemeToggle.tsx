import type { Theme } from '../../types';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => {
  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Theme mode">
      <button 
        className={`theme-toggle__option ${theme === 'light' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => theme !== 'light' && onToggle()}
        aria-pressed={theme === 'light'}
      >
        Light
      </button>
      <button 
        className={`theme-toggle__option ${theme === 'dark' ? 'is-active' : ''}`}
        type="button" 
        onClick={() => theme !== 'dark' && onToggle()}
        aria-pressed={theme === 'dark'}
      >
        Dark
      </button>
    </div>
  );
};