import { render } from '@testing-library/react-native';
import React from 'react';
import App from '../app/App'


describe('Index', () => {
  it('renders correctly', () => {
    render(<App />);
  });
});
