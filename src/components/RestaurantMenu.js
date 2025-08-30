import { useEffect, useState } from "react";
import Shimmer from "./shimmer";
import { useParams } from "react-router-dom";
import { MENU_API } from "../utils/cosntant";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
    const { resId } = useParams(); // Get the restaurant ID from the URL


    const resInfo = useRestaurantMenu (resId);    
    const [showIndex, setShowIndex]  = useState(0);
    if(resInfo === null) {
        return <Shimmer />; // Show loading state while fetching data
    }

    const data = resInfo?.cards.find(item => item?.card?.card?.['@type'] == "type.googleapis.com/swiggy.presentation.food.v2.Restaurant");
    const resData = data?.card?.card?.info;
    const {name,cuisines,cloudinaryImageId,costForTwoMessage} = resData || {};
    const groupedCardObject = resInfo.cards.find(card => 'groupedCard' in card);
    console.log({groupedCardObject});
    const itemCategoryCard = groupedCardObject.groupedCard.cardGroupMap.REGULAR.cards.filter(c => c?.card?.card['@type'] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");;    
    console.log(itemCategoryCard);
    const itemCards = itemCategoryCard.itemCards;


  


    return (
        <div className="text-center">
            <h1 className="text-xl font-bold my-6">{name}</h1>
            <p className="font-bold">{cuisines.join(", ")}</p>
            <h3>{costForTwoMessage}</h3>

            {
                itemCategoryCard.map((category,index) => (
                    <div key={category.card.card.title} className="my-8">
                        <RestaurantCategory showItems = {index === showIndex?true:false} setShowIndex = {()=> setShowIndex(index)} data={category?.card?.card} />
                    </div>
                ))
            }
            
            
        </div>
    );
}

export default RestaurantMenu;