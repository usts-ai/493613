import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders Dominium brand', () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/Dominium/i).length).toBeGreaterThan(0);
});
