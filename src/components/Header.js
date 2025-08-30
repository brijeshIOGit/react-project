import { use, useContext, useState } from 'react';
import { LOGO_URL } from '../utils/cosntant';
import { Link } from 'react-router-dom';
import UserContext from '../utils/UserContext';
import { useSelector } from 'react-redux';

const Header = () => {
  const [btnName, setBtnName] = useState('Login');
  const { loggedInUser } = useContext(UserContext);

  const cartItems = useSelector((store) => store.cart.items);
  console.log(cartItems);

  return (
    <div className="flex justify-between  bg-grey-100 shadow-lg">
      <div className="pl-4 pr-4 ml-4 mr-4">
        <img className="w-20" src={LOGO_URL} alt="logo" />
      </div>
      ̦
      <div className="nav-items flex items-center">
        <ul className="pl-4 pr-4 ml-4 mr-4 flex items-center gap-5 font-bold text-gray-700 ">
          <li className="border-b-2 border-transparent hover:border-gray-500">
            <Link to="/">Home</Link>
          </li>
          <li className="border-b-2 border-transparent hover:border-gray-500">
            <Link to="/about">About Us</Link>
          </li>
          <li className="border-b-2 border-transparent hover:border-gray-500">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li className="border-b-2 border-transparent hover:border-gray-500">
            <Link to="/cart">Cart ({cartItems.length} items)</Link>
          </li>

          <button
            className="border-b-2 border-transparent hover:border-gray-500"
            onClick={() => {
              btnName == 'Login' ? setBtnName('Logout') : setBtnName('Login');
            }}
          >
            {btnName}
          </button>
          <li className="font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
