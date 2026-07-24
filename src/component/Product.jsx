import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Product() {
  const { products, addCart, addWishlist } = useContext(StoreContext);

  return (
    <>
      <h2>Products</h2>

      {products.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <button onClick={() => addCart(item)}>
            Add Cart
          </button>

          <button
            onClick={() => addWishlist(item)}
            style={{ marginLeft: "10px" }}
          >
            Add Wishlist
          </button>
        </div>
      ))}
    </>
  );
}

export default Product;