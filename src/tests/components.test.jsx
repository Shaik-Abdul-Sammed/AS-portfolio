import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from '../components/ErrorBoundary';
import Contact from '../components/Contact';
import CrimeNexusMission from '../components/missions/CrimeNexusMission';
import CommandPalette from '../components/CommandPalette';

describe('Component Smoke & Accessibility Tests', () => {
  it('renders CrimeNexusMission graph nodes with keyboard button semantics', () => {
    render(<CrimeNexusMission />);
    const nodeBtn = screen.getByRole('button', { name: /Select Node-X1/i });
    expect(nodeBtn).toHaveAttribute('tabindex', '0');
  });

  it('validates Contact form email and shows accessible status feedback', async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.type(screen.getByLabelText(/Name/i), 'Recruiter');
    await user.type(screen.getByLabelText(/^Email$/i), 'invalid-email');
    await user.type(screen.getByLabelText(/Message/i), 'Interested in interviewing you.');
    await user.click(screen.getByRole('button', { name: /Compose Email/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/valid email/i);
  });

  it('renders CommandPalette dialog and executes terminal help command', async () => {
    const user = userEvent.setup();
    render(
      <CommandPalette
        open
        onClose={() => {}}
        onNavigateSector={() => {}}
        onOpenHud={() => {}}
        onToggleAudio={() => {}}
        onToggleTheme={() => {}}
        onResetProgress={() => {}}
      />
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    const input = screen.getByLabelText(/Command palette input/i);
    await user.type(input, 'help{Enter}');
    expect(screen.getByText(/Commands: help/i)).toBeInTheDocument();
  });

  it('renders ErrorBoundary children normally when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Healthy Content</div>
      </ErrorBoundary>
    );
    expect(screen.getByText('Healthy Content')).toBeInTheDocument();
  });
});
