import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Wishlist() {
  const { whishlist } = useContext(StoreContext);

  return (
    <div>
      <h2>Wishlist ({whishlist.length})</h2>

      <div className="list">
        {whishlist.length === 0 ? (
          <p className="empty">Wishlist is Empty</p>
        ) : (
          whishlist.map((item, index) => (
            <div className="item" key={index}>
              <span>{item.name}</span>
              <b>₹{item.price}</b>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Wishlist;