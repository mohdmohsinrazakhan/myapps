import React, { useReducer, useState } from 'react'
import { CartContext } from '../Context';

const AddToCartProvider = () => {
const cartReducer  = (state, action) => {
    const [type, payload] = action;
    //  [action.type, action.payload]
    switch (type) {
        case "ADD_TO_CART":
            console.log("Add to cart")
            return {
                ...state,
                cartItems: [
                    ...state.cartItems,
                    {
                        id: payload.id,
                        title: payload.title,
                        thumbnail: payload.thumbnail

                    }
                ]
            }
        case "REMOVE_FROM_CART":
            console.log("Remove from cart")
            return {
                ...state,
                cartItems: state.cartItems.filter((product) => product.id !== payload),
            }
        default:
            return state
           
    }
}    
 const [ cartState,cartDispatch] = useReducer( cartReducer,{ 
    userId: 1,
    cartItems: [

            ] })
  return (
   <CartContext.Provider value={{ cartState, cartDispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export default AddToCartProvider
