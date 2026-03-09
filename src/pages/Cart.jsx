import React from "react";
import { Link } from "react-router-dom";

const Cart = () => {
  return (
    <section className="placeholder-page">
      <h1>Your Cart</h1>
      <p>No items added yet. Browse the latest pad bundles and deals.</p>
      <Link to="/" className="fk-link-btn">
        Continue Shopping
      </Link>
    </section>
  );
};

export default Cart;
