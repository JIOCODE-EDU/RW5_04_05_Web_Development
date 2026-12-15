import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3000/products"

export const fetchProducts = createAsyncThunk("products/fetchProducts" , async(category) => {
  const url = category === "all" ? `${API}/products`:`${API}/products/category/${category}`;
  const res = await fetch(url)
  return console.log(res.json());
  
})

export const fetchCategory = createAsyncThunk("products/fetchProducts" , async() => {
  const res = await fetch(`${API}/products/categories`);
  return res.json()
})

export const fetchProductById = createAsyncThunk("products/fetchProducts" , async(id) => {
  const res = await fetch(`${API}/products/${id}`)
  return res.json()
})

const productSlice = createSlice({
  name:'products',
  initialState:{
    list:[],
    categories:[],
    selected:null,
    selectedCategory:"all",
    loding:false
  },
  reducers:{

  }
})

export default 