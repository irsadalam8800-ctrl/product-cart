import React from 'react'
import { createContext , useState } from 'react'


export const StoreContext = createContext();

function StorProvider({children}) {
   const products = [
    {id: 1, name: "Laptop", price: 50000},
    {id: 2, name: "Mobile", price: 20000},
    {id: 3, name: "Headphone", price: 30000}
   ];

   const [cart, setCart] = useState([]);
   const [whishlist, setWishlist] = useState([]);

   const addCart = (item)=>{
    setCart([...cart, item]);
   };

   const addWishlist = (item) =>{
     setWishlist([...whishlist, item])
   };

  return (
    <StoreContext.Provider
        value={{
            products,
            cart,
            whishlist,
            addCart,
            addWishlist
        }}
        >
        {children}
    </StoreContext.Provider>
      
  )
}

export default StorProvider
