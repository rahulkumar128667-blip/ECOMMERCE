import { useState } from 'react'; 
import { CartProvider } from './CartContext';  
import Productlist from './productlist'; 
import Cart from './Cart'; 
import './App.css'; 
 
function App() { 
   
  const [activePage, setActivePage] = useState('products');  
 
  return ( 
    <CartProvider> 
      <div className="App"> 
        
        <nav style={{ padding: "15px", background: "#222", color: "white" }}> 
          <button onClick={() => setActivePage('products')} style={{ marginRight: "10px" }}> 
            Products 
          </button> 
          <button onClick={() => setActivePage('cart')}> 
            bhandar me bharo       
          </button> 
        </nav> 
 
        <main style={{ padding: "20px" }}> 
          {activePage === 'products' ? ( 
            <Productlist /> 
          ) : ( 
            <Cart /> 
          )} 
        </main> 
      </div> 
    </CartProvider> 
  ); 
} 
 
export default App;