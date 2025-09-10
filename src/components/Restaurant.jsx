import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantItems from "./RestaurantItems";
import { useState } from "react";

const Restaurant = () =>{
   
    const resId = useParams();
    const menuList = useRestaurantMenu(resId)
   const [showIndex,setShowIndex] = useState(0)
    if(menuList === null) return <Shimmer/>

   console.log(menuList?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards)
   const items = menuList?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((item) => item?.card?.card?.["@type"]==="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
   return (
        <div >
            <h1 className="text-2xl  text-center my-2 p-2">{menuList.cards[0].card.card.text}</h1>
            <div className="text-center m-4">
                 <ul> {
                    items.map((item,index)=>{
                   return <RestaurantItems key={item?.card?.card?.categoryId} data = {item?.card?.card} 
                   showItems={index === showIndex ? true : false}
                   setShowIndex = {()=>setShowIndex(index)}
                    />
                    })
                }
                </ul>
            </div>
        </div>
    )
}
export default Restaurant;