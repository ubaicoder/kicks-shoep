import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import reducer from "../reducer/cartReducer";

const CartContext = createContext();
const getLocalCartData = () => {
  const localCartData = localStorage.getItem("shoeCart");
  try {
    return localCartData ? JSON.parse(localCartData) : [];
  } catch (error) {
    console.error("Error parsing local cart data:", error);
    return [];
  }
};

const initialState = {
  //cart: [],
  cart: getLocalCartData(),
  total_item: "",
  total_amount: "",
  shipping_fee: 500,
};


const CartProvider = ({ children }) => {
  
  const [state, dispatch] = useReducer(reducer, initialState);
 
  const addToCart = (id, price, s_name, size, img1) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { id, price, s_name, size, img1 },
    });
  };
  const removeItem = (id) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: id,
    });
  };
  const clearCart = ()=>{
    dispatch({type: "CLEAR_ITEM"});
  };
  const increaseQuantity = (id) => {
    dispatch({type: "INCREASE_QUANTITY", payload: id});
  };
  const decreaseQuantity = (id) => {
    dispatch({type: "DECREASE_QUANTITY", payload: id});
  };

  // to add data in localstorage
  useEffect(() => {
    dispatch({type: "CART_TOTAL_PRICE"});
    localStorage.setItem("shoeCart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <CartContext.Provider value={{ ...state, addToCart, removeItem, clearCart,increaseQuantity,decreaseQuantity}}>
      {children}
    </CartContext.Provider>
  );
};

const useCartContext = () => {
  return useContext(CartContext);
};

export { CartProvider, useCartContext };
