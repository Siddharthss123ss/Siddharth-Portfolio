import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('renders Siddharth Singh DevOps Engineer portfolio hero and resume sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Siddharth Singh/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Junior DevOps Engineer/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: /Software Development Trainee \(DevOps\)/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /AWS CI\/CD Pipeline/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Master of Computer Applications \(MCA\)/i })).toBeInTheDocument();
});

test('interactive terminal responds to commands and resume modal opens', () => {
  render(<App />);

  const input = screen.getByLabelText(/Terminal command input/i);
  fireEvent.change(input, { target: { value: 'help' } });
  fireEvent.submit(input.closest('form'));
  expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();

  const resumeButtons = screen.getAllByRole('button', { name: /Resume/i });
  fireEvent.click(resumeButtons[0]);
  expect(screen.getByRole('dialog', { name: /Siddharth Singh Resume Preview/i })).toBeInTheDocument();
});

test('skills filter tabs filter stack items accurately', () => {
  render(<App />);
  const skillsSection = document.getElementById('skills');
  const containersTab = within(skillsSection).getByRole('tab', { name: /Containers & K8s/i });
  fireEvent.click(containersTab);

  expect(within(skillsSection).getByRole('heading', { name: /Docker & Docker Compose/i })).toBeInTheDocument();
  expect(within(skillsSection).getByRole('heading', { name: 'Kubernetes' })).toBeInTheDocument();
  expect(within(skillsSection).queryByRole('heading', { name: 'MySQL' })).not.toBeInTheDocument();
});
