import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header logo', () => {
  render(<App />);
  const logo = screen.getByText(/e-shop/i);
  expect(logo).toBeInTheDocument();
});
