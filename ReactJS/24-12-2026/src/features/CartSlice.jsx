import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice(
  {
    name:"cart",
    initialState:{items:JSON.parse(localStorage.getItem("cart")) || []},
    reducers:{
      addToCart:(state , action) => {
        const p = action.payload
        const item = state.items.find((i) => i.id === p.id)
        if(item) item.qty += 1
        else state.items.push({id:p.id , title:p.title , price:p.price , image:p.imageUrl , qty:1})
      },
      increaseQty:(state , action) => {
        state.items.find((i) => i.id === action.payload).qty += 1
      },
      decreaseQty:(state , action) => {
        const item = state.items.find((i) => i.id === action.payload)
        if(item.qty > 1) item.qty -= 1
      },
      removeFromCart:(state , action) => {
        state.items = state.items.filter((i) => i.id !== action.payload)
      },
      clearCart:(state) => {
        state.items = [];
      }
    }
  }
)

export const {addToCart , increaseQty , decreaseQty , removeFromCart , clearCart} = cartSlice.actions

export default cartSlice.reducer