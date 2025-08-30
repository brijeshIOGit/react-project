import { act } from 'react';
import RestaurantMenu from '../RestaurantMenu';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import appStore from '../../utils/appStore';
import MOCK_DATA from '../mocks/mockResMenu.json';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../Header';
import Cart from '../Cart';

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(MOCK_DATA),
  })
);

describe('Cart Component Test Cases', () => {
  it('should load Res menu component', async () => {
    //load cart component
    await act(async () => {
      render(
        <BrowserRouter>
          <Provider store={appStore}>
            <Header />
            <RestaurantMenu />
            <Cart />
          </Provider>
        </BrowserRouter>
      );
    });

    const accordianHeader = screen.getByText('Recommended (6)');
    fireEvent.click(accordianHeader);
    const item = screen.getByText('Palak Paneer Dosa');
    expect(item).toBeInTheDocument();
    const foodItems = screen.getAllByTestId('menuItem');
    expect(foodItems.length).toBe(6);

    const addBtns = screen.getAllByRole('button', { name: 'ADD' });
    fireEvent.click(addBtns[0]);
    const cartItems = screen.getByText('Cart (1 items)');
    expect(cartItems).toBeInTheDocument();

    expect(screen.getAllByTestId('menuItem').length).toBe(7);
  });
});
