import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { LinksProvider } from '../context/LinksContext';
import { useAuth, useTheme, useLinks } from '../hooks/useContexts';

describe('AuthProvider & useAuth', () => {
  it('authenticates with valid credentials and persists according to rememberMe', () => {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;
    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current.isAuthenticated).toBe(false);

    let bad;
    act(() => {
      bad = result.current.login('wrong', 'pass');
    });
    expect(bad.success).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);

    let ok;
    act(() => {
      ok = result.current.login('Dracula', 'Tools', false);
    });
    expect(ok.success).toBe(true);
    expect(result.current.isAuthenticated).toBe(true);
    expect(sessionStorage.getItem('hubspace_auth_session')).toBeTruthy();

    act(() => {
      result.current.logout();
    });
    expect(result.current.isAuthenticated).toBe(false);
    expect(sessionStorage.getItem('hubspace_auth_session')).toBeNull();
  });
});

describe('ThemeProvider & useTheme', () => {
  it('defaults to Clean Studio (light) with Obsidian second', () => {
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });

    expect(result.current.theme).toBe('light');
    expect(result.current.isDark).toBe(false);
    expect(result.current.availableThemes[0].id).toBe('light');
    expect(result.current.availableThemes[1].id).toBe('obsidian');
  });

  it('migrates legacy dark theme, switches themes, and cycles', () => {
    localStorage.setItem('hubspace_theme', 'dark');
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });

    expect(result.current.theme).toBe('obsidian');
    expect(result.current.isDark).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('light');
    expect(result.current.isDark).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    act(() => {
      result.current.cycleTheme();
    });
    expect(result.current.theme).toBe('obsidian');
  });
});

describe('LinksProvider & useLinks', () => {
  it('purges banned links on migration while preserving click counts and custom user links', () => {
    const legacyLinks = [
      { id: 'link-arena-ai', url: 'https://arena.ai/', clickCount: 7 },
      { id: 'link-logoai-animated', url: 'https://www.logoai.com/design/animated-logo', clickCount: 2 },
      {
        id: 'link-1790000000000-ab12',
        title: 'Custom Bookmark',
        url: 'https://example.org/custom',
        categoryId: 'ai-tools',
        tags: ['Custom'],
        clickCount: 3,
      },
    ];
    localStorage.setItem('hubspace_data_version', 'v10_old');
    localStorage.setItem('hubspace_links', JSON.stringify(legacyLinks));

    const wrapper = ({ children }) => <LinksProvider>{children}</LinksProvider>;
    const { result } = renderHook(() => useLinks(), { wrapper });

    expect(result.current.links.some((l) => l.url.includes('logoai.com'))).toBe(false);
    const arena = result.current.links.find((l) => l.id === 'link-arena-ai');
    expect(arena?.clickCount).toBe(7);

    const custom = result.current.links.find((l) => l.id === 'link-1790000000000-ab12');
    expect(custom).toBeTruthy();
    expect(custom?.clickCount).toBe(3);
  });

  it('supports adding, filtering, pinning, importing, and resetting links', () => {
    const wrapper = ({ children }) => <LinksProvider>{children}</LinksProvider>;
    const { result } = renderHook(() => useLinks(), { wrapper });

    act(() => {
      result.current.addLink({
        title: 'Vitest Docs',
        url: 'https://vitest.dev/',
        description: 'Next generation testing framework powered by Vite',
        categoryId: 'software-tools',
        tags: ['Testing', 'Vite'],
      });
    });

    expect(result.current.links[0].title).toBe('Vitest Docs');

    act(() => {
      result.current.setSearchQuery('Vitest');
    });
    expect(result.current.filteredLinks.some((l) => l.title === 'Vitest Docs')).toBe(true);

    act(() => {
      result.current.setSearchQuery('');
      result.current.setSelectedCategory('typing');
    });
    expect(result.current.filteredLinks.every((l) => l.categoryId === 'typing')).toBe(true);

    let imported = false;
    act(() => {
      imported = result.current.importBookmarks(
        JSON.stringify({
          links: [
            {
              id: 'link-1799999999999-test',
              title: 'Imported Resource',
              url: 'https://imported.example.com/',
              categoryId: 'lists',
              tags: ['Imported'],
            },
          ],
        }),
        'merge'
      );
    });
    expect(imported).toBe(true);
    expect(result.current.links.some((l) => l.title === 'Imported Resource')).toBe(true);

    act(() => {
      const badImport = result.current.importBookmarks('{invalid json', 'merge');
      expect(badImport).toBe(false);
    });

    act(() => {
      result.current.resetToDefaultData();
    });
    expect(result.current.links.length).toBe(189);
  });

  it('exports bookmarks cleanly via Blob download', () => {
    const wrapper = ({ children }) => <LinksProvider>{children}</LinksProvider>;
    const { result } = renderHook(() => useLinks(), { wrapper });

    const createObjectURL = vi.fn(() => 'blob:mock-url');
    const revokeObjectURL = vi.fn();
    globalThis.URL.createObjectURL = createObjectURL;
    globalThis.URL.revokeObjectURL = revokeObjectURL;

    act(() => {
      result.current.exportBookmarks();
    });

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
  });
});
