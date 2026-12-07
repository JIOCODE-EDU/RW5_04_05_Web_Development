import { configureStore } from "@reduxjs/toolkit";
import ItemReducer from "./ItemReducer";

export const store = configureStore({
  reducer:ItemReducer
})