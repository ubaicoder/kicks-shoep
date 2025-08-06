import React from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../../context/cart_context";
import CartItem from "../CartItem/CartItem";
import { NavLink } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, clearCart, total_amount, shipping_fee } = useCartContext();

  if (cart.length === 0) {
    return (
      <div>
        <h3 className="text-center mt-5">No item in Cart</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Cart Header Row */}
      <div className="cart-heading">
        <p className="cart-column cart-item">Item</p>
        <p className="cart-column cart-price">Price</p>
        <p className="cart-column cart-quantity">Quantity</p>
        <p className="cart-column cart-subtotal">Subtotal</p>
        <p className="cart-column cart-remove">Remove</p>
      </div>
      <hr />

      {/* Cart Items */}
      <div className="cart-items">
        {cart.map((curElem) => (
          <CartItem key={curElem.id} {...curElem} />
        ))}
      </div>
      <div className="two-buttons mt-5">
        <NavLink to="/categories/sneakers">
          <button className="btn btn-primary">Continue Shopping</button>
        </NavLink>
        <button className="btn btn-danger" onClick={clearCart}>
          Clear
        </button>
      </div>
      <div className="w-50 mt-4 border px-2 py-2 mb-4 fw-bold shadow bg-body-tertiary rounded">
        <div>
          <p>Subtotal: {total_amount}</p>
        </div>
        <div>
          <p>Shipping Fee: {shipping_fee}</p>
        </div>

        <hr />
        <div>
          <p>Order Total Amount: {shipping_fee + total_amount}</p>
        </div>
        <div className="mt-2">
         <Link to="/payment"><button className="btn btn-primary">Proceed to Payment</button></Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
