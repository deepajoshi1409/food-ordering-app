import { useEffect , useState} from "react"
import { menuAPI } from "../utils/constants";

const useRestaurantMenu = (resId) =>{
     let [menuList,setMenuList] = useState(null);
    useEffect(()=>{
          fetchData();
    },[])
 const fetchData = async() =>{
        const data = await fetch(menuAPI+resId.id)
        const jsonData = await data.json();
         setMenuList(jsonData?.data)
    }
return menuList;
}
export default useRestaurantMenu