import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { menuAPI } from "../utils/constants";

const Restaurant = () =>{
    let [menuList,setMenuList] = useState(null);
    const resId = useParams();
    console.log(resId)
    useEffect(()=>{
        fetchData();
    },[]);
    const fetchData = async() =>{
        const data = await fetch(menuAPI+resId.id+"&catalog_qa=undefined&query=South%20Indian&submitAction=ENTER")
        const jsonData = await data.json();
        console.log(jsonData)
         setMenuList(jsonData?.data)
    }
    if(menuList === null) return <Shimmer/>

   
    return (
        <div>
            <h1>{menuList.cards[0].card.card.text}</h1>
            <div className="menu">
                 <ul> {
                    menuList?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card?.itemCards.map((item)=>{
                   return <li key={item.card.info.id}>{item.card.info.name}</li>
                    })
                }
                </ul>
            </div>
        </div>
    )
}
export default Restaurant;