import React from "react";
import productReducer from "./ProductSlice";
import authReducer from "./AuthSlice";
import cartReducer from "./CartSlice";
import wishReducer from "./WishlistSlice"
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    product: productReducer,
    cart: cartReducer,
    auth: authReducer,
    wish:wishReducer
  },
});

export default store;
