import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { LinksProvider } from '../context/LinksContext';

function renderApp() {
  return render(
    <ThemeProvider>
      <AuthProvider>
        <LinksProvider>
          <App />
        </LinksProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

describe('HubSpace App integration', () => {
  it('renders login gate, rejects invalid credentials, unlocks dashboard, filters links, and switches views', async () => {
    renderApp();

    // Login screen shown initially
    expect(screen.getByText('Private Atlas Vault')).toBeInTheDocument();

    const userInput = screen.getByPlaceholderText('Enter username');
    const passInput = screen.getByPlaceholderText('Enter password');
    const submitBtn = screen.getByRole('button', { name: /unlock workspace/i });

    // Invalid attempt
    fireEvent.change(userInput, { target: { value: 'invalid' } });
    fireEvent.change(passInput, { target: { value: 'wrong' } });
    fireEvent.click(submitBtn);

    await screen.findByText(/invalid username or password/i);

    // Valid login
    fireEvent.change(userInput, { target: { value: 'Dracula' } });
    fireEvent.change(passInput, { target: { value: 'Tools' } });
    fireEvent.click(submitBtn);

    // Dashboard unlocked (wait for 200ms login simulation delay)
    expect(await screen.findByText('Total Nodes')).toBeInTheDocument();
    expect(screen.getAllByText('176').length).toBeGreaterThan(0);
    expect(screen.getAllByText('14').length).toBeGreaterThan(0);
    expect(screen.getAllByText('My Projects').length).toBeGreaterThan(0);

    // Search filtering
    const searchBox = screen.getByPlaceholderText(/search bookmarks/i);
    fireEvent.change(searchBox, { target: { value: 'Monkeytype' } });
    expect(screen.getByText('Monkeytype')).toBeInTheDocument();
    expect(screen.queryByText('Chatbot Arena (LMSYS)')).not.toBeInTheDocument();

    // Test view switchers on filtered view (fast & deterministic)
    fireEvent.click(screen.getByLabelText('Compact grid view'));
    fireEvent.click(screen.getByLabelText('List view'));
    expect(screen.getByText('Monkeytype')).toBeInTheDocument();

    // Open Add Bookmark modal and create a custom link
    fireEvent.click(screen.getByRole('button', { name: /new link/i }));
    expect(screen.getByText('New Bookmark Node')).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText('https://example.com'), {
      target: { value: 'https://vitest.dev/' },
    });
    fireEvent.change(screen.getByPlaceholderText('e.g. Next.js Documentation'), {
      target: { value: 'Vitest Testing Framework' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create bookmark/i }));
    fireEvent.change(searchBox, { target: { value: 'Vitest' } });
    expect(screen.getByText('Vitest Testing Framework')).toBeInTheDocument();

    // Open Import/Export modal
    fireEvent.click(screen.getByTitle('Backup / Restore Bookmarks (JSON)'));
    expect(screen.getByText('Directory Data & Sync')).toBeInTheDocument();
  }, 15000);
});
