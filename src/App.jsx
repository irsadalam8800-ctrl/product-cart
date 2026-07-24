import React from "react";
import Product from "./component/Product";
import Cart from "./component/Cart";
import Wishlist from "./component/Whishlist";
import StoreProvider from "./context/StoreContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./style.css";
import NavBar from "./NavBar";
function App() {
  return (
    <StoreProvider>
   <BrowserRouter>

        <NavBar/>

        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>

      </BrowserRouter>
      {/* <div>
        <h1>🛒 Shopping Cart Using Context API</h1>

        <Product />

        <div className="section">
          <Cart />
        </div>

        <div className="section">
          <Wishlist />
        </div>
      </div> */}
    </StoreProvider>
  
  );
}

export default App;