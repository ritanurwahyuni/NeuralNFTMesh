// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralNFTMesh title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralNFTMesh/i);
    expect(titleElement).toBeInTheDocument();
});
