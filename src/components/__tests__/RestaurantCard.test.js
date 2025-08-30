import { BrowserRouter } from 'react-router-dom';
import RestaurantCard from '../RestaurantCard';
import MOCK_DATA from '../mocks/resData.mock.json';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('RestaurantCard Component test cases', () => {
  it('should load restaurant card component with prps data', () => {
    //load restaurant card component
    render(
      <BrowserRouter>
        <RestaurantCard resData={MOCK_DATA} />
      </BrowserRouter>
    );

    const name = screen.getByText('New Durga Dosa Corner');
    expect(name).toBeInTheDocument();
  });
});
