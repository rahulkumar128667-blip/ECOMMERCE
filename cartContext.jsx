import { createContext, useState } from "react"; 
 
export const CartContext = createContext(); 
export function CartProvider({ children }){ 
    const [bhandar,setbhandar]=useState([]); 
    const addToCart = ( saman ) =>{ 
        setbhandar([...bhandar,saman]); 
    }; 
    const removeFromCart = ( id ) =>{ 
        setbhandar (bhandar.filter((item) => item.id !== id)); 
    }; 
    return ( 
        <CartContext.Provider value ={{bhandar , addToCart , removeFromCart}}> 
            {children} 
        </CartContext.Provider> 
    ); 
    } 