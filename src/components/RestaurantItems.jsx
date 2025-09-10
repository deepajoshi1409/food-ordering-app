import { useState } from "react"
import ItemCards from "./ItemCards"

const RestaurantItems = ({ data,showItems,setShowIndex }) => {
    const handleClick = () =>{
        setShowIndex();
        // setShowItems(!showItems)
    }
    return (
        <div>
            <div className="  bg-gray-50 w-6/12 mx-auto my-2   border-b-8 border-solid border-gray-300 shadow-xl cursor-pointer"
            onClick={handleClick}
            >
                <div className="text-2xl font-bold  p-6 flex justify-between">
                    <span className="text-xl font-semibold">{data?.title}({data?.itemCards.length})</span>
                    <span>⬇️</span>
                </div>
                <div>
                    {data?.itemCards.map(item => {
                        return (
                           showItems &&  <ItemCards item={item} key={item.card.info.id}/>

                        )
                    })}
                </div>
            </div>

        </div>

    )
}
export default RestaurantItems