import { useDispatch, useSelector } from "react-redux";
import ItemCards from "./ItemCards";
import { clearCart } from "../utils/cartSlice";

const Cart = () =>{
    const cartItems = useSelector((store)=>store.cart.items)
    console.log(cartItems)
    const dispacth = useDispatch();
    const handleClearCart = () =>{
        dispacth(clearCart())
    }
    return(
        <div className="w-6/12 m-auto">
            <h1 className="text-center text-2xl font-bold m-4 p-4">Cart</h1>
            <button className="m-2 p-2 bg-blue-300 rounded-lg cursor-pointer font-bold text-lg"
            onClick={handleClearCart}>Clear cart</button>
           <div>
            { cartItems.map((item) => {
            return <ItemCards item={item}/>

            })}
           </div>
        </div>
    )
}
export default Cart;