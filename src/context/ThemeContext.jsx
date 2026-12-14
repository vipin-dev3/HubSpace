import React, { useEffect, useState } from 'react';
import { THEMES } from '../constants/themes';
import { ThemeContext } from './store';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hubspace_theme');
      if (saved) {
        // Migration if user had old 'dark' value
        if (saved === 'dark') return 'obsidian';
        // Validate saved matches one of our themes
        if (THEMES.some((t) => t.id === saved)) return saved;
      }
      return 'obsidian'; // Default theme
    } catch {
      return 'obsidian';
    }
  });

  const activeThemeMeta = THEMES.find((t) => t.id === theme) || THEMES[0];
  const isDark = activeThemeMeta.isDark;

  useEffect(() => {
    const root = document.documentElement;

    // Apply data-theme attribute for CSS variable switching
    root.setAttribute('data-theme', theme);

    // Apply dark class so Tailwind's dark: modifiers continue working
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('hubspace_theme', theme);
    } catch (e) {
      console.warn('LocalStorage error saving theme:', e);
    }
  }, [theme, isDark]);

  // Quick cycle through available themes
  const cycleTheme = () => {
    const currentIndex = THEMES.findIndex((t) => t.id === theme);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    setTheme(THEMES[nextIndex].id);
  };

  // Toggle between current dark theme and light theme
  const toggleTheme = () => {
    if (isDark) {
      setTheme('light');
    } else {
      setTheme('obsidian');
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        cycleTheme,
        isDark,
        activeThemeMeta,
        availableThemes: THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
