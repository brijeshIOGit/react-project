import { render, screen } from '@testing-library/react';
import Contact from '../Contact';
import '@testing-library/jest-dom';

describe('Contact Us Component Test Cases', () => {
  beforeAll(() => {});

  beforeEach(() => {});
  it('should load contact us component', () => {
    render(<Contact />);
    const heading = screen.getByRole('heading');
    expect(heading).toBeInTheDocument();
  });

  it('should load button in contact us component', () => {
    render(<Contact />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('should load input in contact us component', () => {
    render(<Contact />);
    const input = screen.getByPlaceholderText('Name');
    expect(input).toBeInTheDocument();
  });

  it('should load all input in contact us component', () => {
    render(<Contact />);
    const input = screen.getAllByRole('textbox');
    expect(input.length).toBe(2);
  });
});
