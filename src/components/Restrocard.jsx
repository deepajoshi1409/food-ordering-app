import { CDN_URL } from "../utils/constants";
const Restrocard = (props) =>{
  const {resData} = props;
  const {name,cuisines = [],avgRating,cloudinaryImageId} = resData?.card?.card?.info || {};
return (
  <div className='card'>
    <img src={CDN_URL+cloudinaryImageId} alt='image'/>
    <h3>{name}</h3>
    <h4>{cuisines.join(", ")}</h4>
    <h4>{avgRating} stars</h4>
  </div>
)
}

export default Restrocard;