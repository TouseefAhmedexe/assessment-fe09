import { render, screen } from '@testing-library/react';
import App from './App';

test('renders task manager heading', function () {
  render(<App />);
  const heading = screen.getByText('Task Manager');
  expect(heading).toBeInTheDocument();
});

test('renders initial tasks', function () {
  render(<App />);
  expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  expect(screen.getByText('Read a book')).toBeInTheDocument();
  expect(screen.getByText('Complete React assignment')).toBeInTheDocument();
});

test('shows task counts', function () {
  render(<App />);
  expect(screen.getByText('Total: 3')).toBeInTheDocument();
  expect(screen.getByText('Completed: 1')).toBeInTheDocument();
  expect(screen.getByText('Pending: 2')).toBeInTheDocument();
});
