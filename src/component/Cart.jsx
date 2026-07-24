import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Cart() {
  const { cart } = useContext(StoreContext);

  return (
    <div className="list">
      <h1>🛒 CART</h1>
      {cart.length === 0 ? (
        <p className="empty">Cart is Empty</p>
      ) : (
        cart.map((item, index) => (
          <div className="item" key={index}>
            <span>{item.name}</span>
            <b>₹{item.price}</b>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;