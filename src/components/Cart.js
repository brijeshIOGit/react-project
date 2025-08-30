import { useDispatch, useSelector } from 'react-redux';
import ItemList from './ItemList';
import { clearCart } from '../utils/cartSlice';

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearCart());
  };
  return (
    <div className="text-center m-4 p-4">
      <h1 className="font-bold text-2xl mb-4">Cart</h1>
      <div className="w-6/12 m-auto">
        {cartItems.length === 0 ? (
          <div className="text-gray-500 text-lg my-8">
            Your cart is empty. Please add items to cart!
          </div>
        ) : (
          <>
            <button
              className="bg-orange-500 cursor-pointer text-white px-4 py-2 rounded-lg mb-4 hover:bg-orange-600 transition-colors duration-200"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>
            <ItemList items={cartItems} />
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
