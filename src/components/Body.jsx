import { Link } from "react-router-dom";
import Restrocard from "./Restrocard.jsx";
import Shimmer from "./Shimmer.jsx";
import { useEffect, useState } from "react";
const Body = () => {
    const [listOfRestraunts, setListOfRestraunts] = useState([]);
    const [filterdRestraunt,setFilterdrestraunt] = useState([]);
    const [searchText,setSearchText] = useState("")
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&collection=83634&tags=layout_CCS_SouthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
        const json = await data.json();
        setListOfRestraunts(json.data.cards);
        setFilterdrestraunt(json.data.cards)
    }
    if(listOfRestraunts.length === 0){
        return <Shimmer/>
    }
    return (
        <div>
            <div className='filter'>
                <div className="search">
                    <input type="text" className="searchBox" value={searchText} 
                    onChange={(e)=>{
                        setSearchText(e.target.value)
                    }}></input>
                    <button className="searchBtn" onClick={()=>{
                        console.log(searchText)
                        const filterdData = listOfRestraunts.filter((res)=>res?.card?.card?.info?.name.toLowerCase().includes(searchText.toLowerCase()))
                        setFilterdrestraunt(filterdData)
                    }}>Search</button>
                </div>
                <button className="filter-btn" onClick={() => {
                    const filteredData = listOfRestraunts.filter((res) => res?.card?.card?.info?.avgRatingString > 4.5)
                    setFilterdrestraunt(filteredData)
                }}>See TopRated Restraunts</button>
            </div>
            <div className='restraunt-cards'>
                {
                    filterdRestraunt.map(res =>
                        res?.card?.card?.info && 
                      <Link  key={res?.card?.card?.info?.id} to={"/restaurant/"+res?.card?.card?.info?.id}> <Restrocard resData={res} /></Link> )
                }

            </div>
        </div>
    )
}

export default Body;