import React from 'react';
import './Header.css';
import { Moon, Sun } from 'lucide-react';

const Header = ({ theme, onToggleTheme }) => {
  const getTodayDate = () => {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="main-header">
      <div className="greeting-section">
        <h2 className="greeting">Good Morning, Maya ☀️</h2>
        <p className="date-display">{getTodayDate()}</p>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="theme-toggle float-hover"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          <span>{theme === 'light' ? 'Dark' : 'Light'} Mode</span>
        </button>

        <div className="cycle-badge float-hover">
          <span className="cycle-text">Day 12 🌸 | Follicular Phase</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
