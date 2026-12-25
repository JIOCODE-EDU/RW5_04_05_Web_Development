import { createSlice } from "@reduxjs/toolkit";

const WishlistSlice = createSlice(
  {
    name:"wishlist",
    initialState:{items:JSON.parse(localStorage.getItem("wishlist")) || []},
    reducers:{
      addToWishlist:(state , action) => {
        const p = action.payload
        const item = state.items.find((i) => i.id === p.id)
        if(item) item.qty += 1
        else state.items.push({id:p.id , title:p.title , price:p.price , image:p.imageUrl , qty:1})
      },
      removeFromWishlist:(state , action) => {
        state.items = state.items.filter((i) => i.id !== action.payload)
      },
      clearWishlist:(state) => {
        state.items = [];
      }
    }
  }
)

export const {addToWishlist , removeFromWishlist , clearWishlist} = WishlistSlice.actions

export default WishlistSlice.reducer