import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  const themes = [
    { key: 'default', label: 'Default' },
    { key: 'builder', label: 'Builder Mode' },
    { key: 'zen', label: 'Zen Mode' },
  ];

  return (
    <div className="theme-switcher">
      {themes.map(t => (
        <button
          key={t.key}
          className="theme-btn"
          onClick={() => toggleTheme(t.key)}
          style={{ background: theme === t.key ? 'var(--accent-color)' : 'var(--card-bg)', color: theme === t.key ? 'white' : 'var(--text-color)' }}
          aria-label={`Switch to ${t.label}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;