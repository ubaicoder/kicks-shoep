import React, { useEffect, useState } from "react";
import "./CartItem.css";
import { useCartContext } from "../../context/cart_context";

const CartItem = ({ id, s_name, price, size, image, quantity }) => {
  const { removeItem, increaseQuantity, decreaseQuantity } = useCartContext();
  const newprice = parseFloat(price); // converts string into number
 // const [amount, setAmount] = useState(1);
  const [subtotal, setSubtotal] = useState(newprice * quantity);

  useEffect(() => {
    setSubtotal(quantity * newprice);
  }, [quantity, newprice]);
  // const setIncrease = () => {
  //   setAmount((prevAmount) => prevAmount + 1);
  // };
  // const setDecrease = () => {
  //   setAmount((prevAmount) => (prevAmount > 1 ? prevAmount - 1 : 1));
  // };

  return (
    <>
      <div className="cart-row">
        {/* Item (Image & Name) */}
        <div className="cart-item-name">
          <figure>
            <img src={image} alt={id} />
          </figure>
          <div>
            <p>{s_name}</p>
            <p className="size-text">Size: {size}</p>
          </div>
        </div>

        <p className="cart-price">₹{newprice}</p>

        <p className="cart-quantity">
          {
            <>
              <div className="cart-button2">
                <button onClick={() => decreaseQuantity(id)} className="increase">
                  -
                </button>
                <div>{quantity}</div>
                <button onClick={() => increaseQuantity(id)} className="increase">
                  +
                </button>
              </div>
            </>
          }
        </p>

        <p className="cart-subtotal">₹{subtotal}</p>

        <p className="cart-remove" onClick={() => removeItem(id)}>
          🗑️
        </p>
      </div>
     
    </>
  );
};

export default CartItem;
