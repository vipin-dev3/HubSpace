import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { LinksProvider } from '../context/LinksContext';
import ThemeSelector from '../components/common/ThemeSelector';
import FilterBar from '../components/dashboard/FilterBar';
import EmptyState from '../components/dashboard/EmptyState';
import LinkCardDetailed from '../components/links/LinkCardDetailed';
import LinkCardCompact from '../components/links/LinkCardCompact';
import LinkRowList from '../components/links/LinkRowList';
import CategorySection from '../components/links/CategorySection';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';

function Providers({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LinksProvider>{children}</LinksProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

const sampleLink = {
  id: 'link-sample',
  title: 'Example Resource',
  url: 'https://example.com/tool',
  description: 'A sample resource for testing card components.',
  categoryId: 'ai-tools',
  tags: ['AI', 'Testing', 'Sample'],
};

const sampleCategory = {
  id: 'ai-tools',
  name: 'AI & Machine Learning',
  description: 'AI tools',
  icon: 'Brain',
};

describe('UI components coverage', () => {
  it('ThemeSelector opens dropdown and switches themes', () => {
    render(
      <Providers>
        <ThemeSelector showLabel={true} />
      </Providers>
    );

    const trigger = screen.getByLabelText('Select color theme');
    fireEvent.click(trigger);

    const draculaBtn = screen.getByText('Dracula');
    fireEvent.click(draculaBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dracula');
  });

  it('FilterBar supports category selection via dropdown and pills', () => {
    render(
      <Providers>
        <FilterBar />
      </Providers>
    );

    const dropdownBtn = screen.getByText('All Categories').closest('button');
    fireEvent.click(dropdownBtn);
    expect(screen.getAllByText('All Categories').length).toBeGreaterThan(1);

    const typingButtons = screen.getAllByText('Typing Mastery');
    fireEvent.click(typingButtons[0]);
    expect(screen.getByText('Filtered:')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Reset'));
    expect(screen.queryByText('Filtered:')).not.toBeInTheDocument();
  });

  it('EmptyState renders and resets filters cleanly', () => {
    render(
      <Providers>
        <EmptyState />
      </Providers>
    );

    expect(screen.getByText('No Matching Resources Found')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /reset filters/i }));
  });

  it('Link cards copy URLs and filter by tag', () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(
      <Providers>
        <CategorySection category={sampleCategory} links={[sampleLink]} />
        <LinkCardDetailed link={sampleLink} />
        <LinkCardCompact link={sampleLink} />
        <LinkRowList link={sampleLink} />
      </Providers>
    );

    const copyButtons = screen.getAllByTitle('Copy URL');
    copyButtons.forEach((btn) => fireEvent.click(btn));
    expect(writeText).toHaveBeenCalledWith('https://example.com/tool');

    const tagButtons = screen.getAllByText('#AI');
    fireEvent.click(tagButtons[0]);
  });

  it('useKeyboardShortcuts handles /, Ctrl+K, Alt+N, and Escape', () => {
    const onSearchFocus = vi.fn();
    const onAddLink = vi.fn();
    const onClearSearch = vi.fn();

    function ShortcutHarness() {
      useKeyboardShortcuts({ onSearchFocus, onAddLink, onClearSearch });
      return <input data-testid="box" />;
    }

    render(<ShortcutHarness />);
    fireEvent.keyDown(window, { key: '/' });
    expect(onSearchFocus).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(onSearchFocus).toHaveBeenCalledTimes(2);

    fireEvent.keyDown(window, { key: 'n', altKey: true });
    expect(onAddLink).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClearSearch).toHaveBeenCalledTimes(1);
  });
});
