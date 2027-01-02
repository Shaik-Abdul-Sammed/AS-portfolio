import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from '../components/Hero';
import Contact from '../components/Contact';
import Projects from '../components/Projects';
import Experience from '../components/Experience';

describe('Recruiter Portfolio Smoke & Accessibility Tests', () => {
  it('renders Hero with name, role, CGPA 8.1, and Resume link', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { name: /Shaik Abdul Sammed/i })).toBeInTheDocument();
    expect(screen.getByText(/8\.1 \/ 10/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download Resume/i })).toHaveAttribute(
      'href',
      expect.stringMatching(/resume\.pdf$/)
    );
  });

  it('renders Featured Projects and Secondary Archive with domain filters', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    expect(screen.getByRole('heading', { name: /DEVOPS-Shield/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /CRIMENEXUS/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /SchemeSetu/i })).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /^Security$/i })[0]);
    expect(screen.getByText(/Showing \d+ of \d+ repositories/i)).toBeInTheDocument();
  });

  it('renders Experience, Zetheta tracker, and Target Roles', () => {
    render(<Experience />);
    expect(screen.getByText(/Zetheta Algorithms/i)).toBeInTheDocument();
    expect(screen.getByText(/MLOps & AI Platform/i)).toBeInTheDocument();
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
});
