import { useEffect,useState } from "react";
const useListOfRestaurant = () =>{
      const [listOfRestraunts, setListOfRestraunts] = useState([]);
useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&collection=83634&tags=layout_CCS_SouthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
        const json = await data.json();
        setListOfRestraunts(json?.data?.cards);
    }
    return listOfRestraunts;
}
export default useListOfRestaurant