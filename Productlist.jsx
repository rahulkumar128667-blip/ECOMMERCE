import { useContext }  from "react"; 
import { CartContext } from "./CartContext"; 
function Productlist(){ 
    const { addToCart } = useContext(CartContext); 
    const products=[ 
        { id: 1, name: "Laptop", price: 50000 }, 
    { id: 2, name: "Phone", price: 20000 }, 
    { id: 3, name: "Headphones", price: 2000 } 
    ]; 
    return( 
        <div> 
            <h1> product </h1> 
            {products.map((product) => ( 
                <div key={product.id}style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" 
}}> 
                    <h3>{product.name}</h3> 
   <p> rupees :₹{product.price} </p> 
                    <button onClick={() => addToCart(product)}> bhandar me dalo</button> 
                </div> 
           ) )} 
        </div> 
    ) 
} 
export default Productlist; 