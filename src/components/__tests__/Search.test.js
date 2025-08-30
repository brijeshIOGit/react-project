import { fireEvent, render, screen } from '@testing-library/react';
import Body from '../Body';
import MOCK_DATA from '../mocks/mockRestaurantList.json';
import { BrowserRouter } from 'react-router-dom';
import { act } from 'react-dom/test-utils';
import '@testing-library/jest-dom';

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(MOCK_DATA),
  })
);
describe('Search Component', () => {
  it('should render the body component with search button', async () => {
    await act(async () => {
      render(
        <BrowserRouter>
          <Body />
        </BrowserRouter>
      );
    });

    const searchBtn = screen.getByRole('button', { name: 'Search' });
    const searchIput = screen.getByTestId('searchInput');
    fireEvent.change(searchIput, {
      target: {
        value: 'Pizza',
      },
    });

    fireEvent.click(searchBtn);
    const cards = screen.getAllByTestId('resCard');
    expect(cards.length).toBe(1);
    expect(searchBtn).toBeInTheDocument();
  });
});
