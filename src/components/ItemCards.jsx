import { useDispatch } from "react-redux"
import { CDN_URL } from "../utils/constants"
import { addItem } from "../utils/cartSlice";

const ItemCards = ({item}) =>{
    const dispacth = useDispatch();
    const handleClick = (item) =>{
        dispacth(addItem(item))
    }
    return (
        <div className="flex justify-between border-b-1 border-solid border-gray-300  m-2 p-4 ">
                            <div className=" text-left  w-9/12">
                                <div className="font-bold text-xl"> {item.card.info.name}</div>
                                <div className="font-semibold text-lg"> ₹{item.card.info.price/100}</div>
                                <p>{item.card.info.description }</p>
                            </div>
                            <div className="w-3/12">
                                <button className="absolute bg-black text-white rounded-xl cursor-pointer p-2"
                                 onClick={()=>handleClick(item)}>Add+</button>
                                <img src={CDN_URL + item.card.info.imageId}/>
                                </div>
                            </div>
    )
}
export default ItemCards;