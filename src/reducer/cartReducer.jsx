import React from "react";


const cartReducer = (state, action) => {
  // To add item
  if (action.type === "ADD_TO_CART") {
    let { id, price, s_name, size, img1 } = action.payload;
    
    
    // To check existing product
    let existingProduct = state.cart.find(
      (curItem) => curItem.id === id + size //curItem is the current item in the cart
    );

    if(existingProduct){
      let updatedProduct = state.cart.map((curItem) => {
        if(curItem.id == id + size) {
          return {
            ...curItem,
            quantity: curItem.quantity + 1,
          };
        } else {
          return curItem;
        }
      });
      return{
        ...state,
        cart: updatedProduct,
      }; 
    }else{
    // console.log(id,price,s_name,size);
    let productid = id + size;
    let cartProduct;
    cartProduct = {
      id: productid,
      s_name,
      size,
      price,
      image: img1,
      quantity: 1,
    };
    console.log(state.cart)
    return {
      ...state,//creates a new state object with all the previous properties.
      cart: [...state.cart, cartProduct], //state.cart refers to the array of items currently in the cart.
      
    };
    // The result is a completely new state object with the updated cart while keeping all the other properties intact.
  }
  }
  // To remove item
  if(action.type === "REMOVE_ITEM") {
    let updatedCart = state.cart.filter((curItem)=> curItem.id != action.payload); //updatedcart is an array
    return {
      ...state,
      cart: updatedCart,
    };
  }
  // To clear cart
  if(action.type === "CLEAR_ITEM") {
    return {
      ...state,
      cart: [],
    }
  }
  if (action.type === "INCREASE_QUANTITY") {
    let updatedProduct = state.cart.map((curItem) => {
      if (curItem.id === action.payload) {
        return {
          ...curItem,
          quantity: curItem.quantity + 1,
        };
      }
      return curItem;
    });

    return {
      ...state,
      cart: updatedProduct,
    };
  }
  if (action.type === "DECREASE_QUANTITY") {
    let updatedProduct = state.cart.map((curItem) => {
      if (curItem.id === action.payload) {
        let newQuantity = curItem.quantity > 1 ? curItem.quantity - 1 : 1;
        return {
          ...curItem,
          quantity: newQuantity,
        };
      }
      return curItem;
    });

    return {
      ...state,
      cart: updatedProduct,
    };
  }

  // To show the total price of the items
  if(action.type === "CART_TOTAL_PRICE") {
    let total_price = state.cart.reduce((initalVal, curElem) => {
     let {price,quantity} = curElem;
     initalVal = initalVal + price * quantity;
     return initalVal
    },0);
    return{
      ...state,
      total_amount: total_price,
    };
  }
  return state;
};

export default cartReducer;
