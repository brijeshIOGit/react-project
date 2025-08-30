import { use, useEffect, useState } from "react";
import { MENU_API } from "./cosntant";

const useRestaurantMenu = (restaurantId) => {
    const [resInfo, setResInfo] = useState(null);
 
    useEffect(() => {
        fetchMenu();
    }, []);
    const fetchMenu = async () => {
            const res = await fetch(MENU_API + restaurantId);
            const data = await res.json();
            setResInfo(data.data);
            
    };

  return resInfo;
}

export default useRestaurantMenu;