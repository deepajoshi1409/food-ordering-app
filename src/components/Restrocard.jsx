import { CDN_URL } from "../utils/constants";
const Restrocard = (props) =>{
  const {resData} = props;
  const {name,cuisines = [],avgRating,cloudinaryImageId} = resData?.card?.card?.info || {};
return (
  <div className='m-4 p-4 w-[300px] bg-gray-100 rounded-lg'>
    <img className="rounded-2xl" src={CDN_URL+cloudinaryImageId} alt='image'/>
    <h3 className="text-2xl my-3 font-bold">{name}</h3>
    <h4 className="text-xl my-3">{cuisines.join(", ")}</h4>
    <h4 className="my-3">{avgRating} stars</h4>
  </div>
)
}

export const PromotedRestroCard = (Restrocard) =>{
  return (
    (props) =>{
      return (
        <div>
          <label className="absolute bg-black text-white m-2 p-2 rounded-lg"> Promoted </label>
          <Restrocard {...props}/>
        </div>
        
      )
    }
  )
}
export default Restrocard;