import { CDN_URL } from '../utils/cosntant';

const RestaurantCard = (props) => {
  const { resData } = props;
  console.log(props);

  const { info } = resData;
  const { name, cuisines, avgRating, sla } = info;
  const imageBaseUrl = CDN_URL;
  const imageId = info.cloudinaryImageId;
  const imageUrl = imageBaseUrl + imageId;

  return (
    <div
      data-testid="resCard"
      className="w-[250px] h-[300px] flex flex-col border-1 p-3 border-gray-300 rounded-lg hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out"
    >
      <img
        className="h-40 w-full object-cover rounded-lg mb-4"
        src={imageUrl}
        alt="restaurant logo"
      />
      <div className="flex flex-col flex-grow">
        <h3 className="font-bold text-xl mb-2 truncate">{name}</h3>
        <p className="text-sm text-gray-600">⭐ {avgRating}</p>
        <p className="text-sm text-gray-600">{sla.deliveryTime} mins</p>
        <p className="text-sm text-gray-600 truncate">{cuisines.join(', ')}</p>
      </div>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => (
    <div className="relative">
      <RestaurantCard {...props} />
      {props.resData.promoted && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          PROMOTED
        </span>
      )}
    </div>
  );
};
export default RestaurantCard;
