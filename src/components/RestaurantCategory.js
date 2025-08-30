import { useState } from "react";
import ItemList from "./ItemList";

const RestaurantCategory = (props) => {
    const {title, itemCards} = props.data;
    const showItems = props.showItems;
    const setShowIndex = props.setShowIndex;
    const handleClick = () => {
        setShowIndex();
    }
     
    return (
        <div>
            <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4  items-center mb-4 cursor-pointer">
                <div className="flex justify-between cursor-pointer" onClick={handleClick}>
                    <span className="font-bold text-lg">{title} ({itemCards.length})</span>  
                    <span> {showItems ? '⬆️' : '⬇️ '} </span>
                </div>
                {showItems && <ItemList items={itemCards}/>}
            
            </div>
            
        </div>
    );
}
export default RestaurantCategory;