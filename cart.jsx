import { useContext } from "react"; 
import {CartContext} from "./CartContext"; 
function Cart(){ 
    const { bhandar , removeFromCart } = useContext(CartContext); 
    return( 
        <div> 
            <h1> humara bhandar</h1> 
            {bhandar.length === 0 && <p> bhandar khali hai </p>} 
            {bhandar.map((item)=>( 
               <div key={item.id}> 
                    <h3>{item.name}</h3> 
                    <p> ₹{item.price} </p> 
                    <button onClick={()=> removeFromCart(item.id)}> 
                        bahar nikalo iss saman ko 
                    </button> 
                    </div> 
            ))} 
        </div> 
    ) 
} 
export default Cart;