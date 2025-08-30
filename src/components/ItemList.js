import { useDispatch } from 'react-redux';
import { CDN_URL } from '../utils/cosntant';
import { addItem } from '../utils/cartSlice';

const ItemList = ({ items }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };
  return (
    <div>
      {items.map((item) => (
        <div
          data-testid="menuItem"
          key={item.card.info.id}
          className="border-b border-gray-200 py-4 flex items-start justify-between gap-4"
        >
          <div className="flex-grow pr-4 text-left">
            <div className="font-medium text-base text-gray-700">{item.card.info.name}</div>
            <div className="text-sm font-medium text-gray-600 mt-1">
              ₹{item.card.info.price / 100 || item.card.info.defaultPrice / 100}
            </div>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              {item.card.info.description}
            </p>
          </div>
          <div className="flex-shrink-0 w-28 relative">
            {item.card.info.imageId && (
              <>
                <div className="relative">
                  <img
                    className="w-full h-28 object-cover rounded-lg"
                    src={CDN_URL + item.card.info.imageId}
                    alt={item.card.info.name}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black to-transparent opacity-40 rounded-b-lg"></div>
                  <button
                    className="absolute cursor-pointer bottom-1 left-1/2 transform -translate-x-1/2 bg-white text-orange-500 font-bold px-4 py-1 text-sm rounded-lg shadow-md hover:bg-orange-500 hover:text-white transition-colors duration-200"
                    onClick={() => handleAddItem(item)}
                  >
                    ADD
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
