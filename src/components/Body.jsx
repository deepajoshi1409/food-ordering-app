import { Link } from "react-router-dom";
import Restrocard, { PromotedRestroCard } from "./Restrocard.jsx";
import Shimmer from "./Shimmer.jsx";
import { useContext, useEffect, useState } from "react";
import useOnlineStatus from "../utils/useOnlineStatus.jsx";
import UserContext from "../utils/UserContext.jsx";
const Body = () => {
    const [listOfRestraunts, setListOfRestraunts] = useState([]);
    const [filterdRestraunt,setFilterdrestraunt] = useState([]);
    const [searchText,setSearchText] = useState("");
    const RestrocardPromoted = PromotedRestroCard(Restrocard);
    const {loggedInUser,setUserName} = useContext(UserContext)
    
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&collection=83634&tags=layout_CCS_SouthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
        const json = await data.json();
        setListOfRestraunts(json.data.cards);
        setFilterdrestraunt(json.data.cards)
    }
    if(!useOnlineStatus()) return (<div>you are offine !!! check your internet</div>)
    if(listOfRestraunts.length === 0){
        return <Shimmer/>
    }

    return (
        <div>
            <div className='filter flex items-center'>
               
                <div className="search">
                    <input type="text" className="border border-solid border-black m-4 px-4 py-2 rounded-xl" value={searchText} 
                    onChange={(e)=>{
                        setSearchText(e.target.value)
                    }}></input>
                    <button className="border border-solid bg-blue-500 px-4 py-2 rounded-xl text-white text-xl cursor-pointer" onClick={()=>{
                        const filterdData = listOfRestraunts.filter((res)=>res?.card?.card?.info?.name.toLowerCase().includes(searchText.toLowerCase()))
                        setFilterdrestraunt(filterdData)
                    }}>Search</button>
                </div>
                <button className="m-3 border border-solid bg-blue-500 rounded-xl text-xl text-white px-4 py-2 cursor-pointer " onClick={() => {
                    const filteredData = listOfRestraunts.filter((res) => res?.card?.card?.info?.avgRatingString > 4.5)
                    setFilterdrestraunt(filteredData)
                }}>See TopRated Restraunts</button>
                <div>
                    <input className="borderborder-solid border-black m-4 px-4 py-2 rounded-xl" value={loggedInUser} 
                    onChange={(e)=>setUserName(e.target.value)} ></input>
                </div>
            </div>
            <div className='flex flex-wrap'>
                {
                    filterdRestraunt.map(res =>
                        res?.card?.card?.info && 
                      <Link  key={res?.card?.card?.info?.id} to={"/restaurant/"+res?.card?.card?.info?.id}> 
                      
                      {(res?.card?.card?.info?.promoted) ? <RestrocardPromoted resData={res}/> :  <Restrocard resData={res} />}
                     
                      
                      </Link> 
                      )
                }

            </div>
        </div>
    )
}

export default Body;