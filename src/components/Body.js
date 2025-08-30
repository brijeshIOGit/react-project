import RestaurantCard, {withPromotedLabel} from "./RestaurantCard";

import resList from "../utils/mockData";
import { useContext, useEffect, useState } from "react";
import Shimmer from "./shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";


const Body = () => {
    const [listOfRestaurant,setListOfRestaurant] = useState([]);
    const [filteredListOfRestaurant,setfilteredListOfRestaurant] = useState([]);
    const [searchText,setSearchText] = useState("");
    // const [userName,setUserName] = useState("");
    const {loggedInUser,setUserName} = useContext(UserContext);
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7041&lng=77.1025&page_type=DESKTOP_WEB_LISTING");
            const json = await response.json();
            console.log(json);
            const foodGridCard = json.data.cards.find(
                (cardObj) =>
                    cardObj.card?.card?.gridElements?.infoWithStyle?.["@type"] ===
                    "type.googleapis.com/swiggy.seo.widgets.v1.FoodRestaurantGridListingInfo"
            );
            const restaurants = foodGridCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
            console.log({ restaurants });
            setListOfRestaurant(restaurants);
            setfilteredListOfRestaurant(restaurants);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    console.log("Body Rendered");

    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

    const onlineStatus = useOnlineStatus();
    if(onlineStatus === false) {
        return <h1>🔴 Offline, Please check your internet connection!!</h1>
    }

    if(listOfRestaurant.length === 0) {
        return <Shimmer />; // Show shimmer effect while loading data
    }
    return (
        <div className="body p-4 m-4">
            <div className="flex mb-8">
                <div className="">
                    <input type="text" className="border-1 border-gray-300 rounded-sm p-1 w-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500" placeholder="Search"   onChange={(e) => setSearchText(e.target.value)} value={searchText}/>
                    <button className='ml-2 border-1 p-1 rounded-md w-24 bg-orange-400 border-orange-500 text-white hover:cursor-pointer' 
                  
                    onClick={() => {
                        if(searchText.trim() === "") {
                            setfilteredListOfRestaurant(listOfRestaurant);
                        }else{
                            const filteredData = listOfRestaurant.filter((res) =>
                                res.info.name.toLowerCase().includes(searchText.toLowerCase())
                            );
                            setfilteredListOfRestaurant(filteredData);
                        }
                        
                        console.log("Search clicked", searchText);
                    }}
                    >Search</button>
                </div>
                
                {/* <button className='' onClick={()=>{
                    const filterData = filteredListOfRestaurant.filter((res) => res.info.avgRating > 4);
                    console.log(filterData);
                    setfilteredListOfRestaurant(filterData);

                }}> Filter</button> */}
                <div className="ml-4">
                    <input type="text"
                     className="border-1 border-gray-300 rounded-sm p-1 w-sm focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 mr-4" 
                     placeholder="User Name"   onChange={(e) => setUserName(e.target.value)} value={loggedInUser}/>
                    <button className='ml-2 border-1 p-1 rounded-md w-24 bg-orange-400 border-orange-500 text-white hover:cursor-pointer' > Update</button>
                            
                </div>
            </div>
            <div className="grid grid-cols-6 gap-4">
                {
                    filteredListOfRestaurant.map((res) => {
                        return (
                            <Link className="mb-4" key={res.info.id} to={"/restaurant/"+res.info.id}>
                            {
                                res.promoted ? (
                                    <RestaurantCardPromoted resData={res} />
                                ) : (
                                    <RestaurantCard resData={res} />
                                )
                            }
                            </Link>
                        )
                    })
                }
               

            </div>
        </div>
    )
}
export default Body;