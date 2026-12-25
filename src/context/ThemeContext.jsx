import React, { useEffect, useState } from 'react';
import { THEMES } from '../constants/themes';
import { ThemeContext } from './store';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hubspace_theme');
      if (saved) {
        if (saved === 'dark') return 'obsidian';
        if (THEMES.some((t) => t.id === saved)) return saved;
      }
      return 'obsidian';
    } catch {
      return 'obsidian';
    }
  });

  const activeThemeMeta = THEMES.find((t) => t.id === theme) || THEMES[0];
  const isDark = activeThemeMeta.isDark;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.backgroundColor = activeThemeMeta.colors.bg;
    if (document.body) {
      document.body.style.backgroundColor = activeThemeMeta.colors.bg;
    }

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', activeThemeMeta.colors.bg);
    }

    try {
      localStorage.setItem('hubspace_theme', theme);
    } catch (e) {
      console.warn('LocalStorage error saving theme:', e);
    }
  }, [theme, isDark, activeThemeMeta.colors.bg]);

  const cycleTheme = () => {
    const currentIndex = THEMES.findIndex((t) => t.id === theme);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    setTheme(THEMES[nextIndex].id);
  };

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
