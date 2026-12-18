import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3000/products"

export const fetchProducts = createAsyncThunk("products/fetchProducts" , async(category) => {
  const url = category === "all" ? `${API}/products`:`${API}/products/category/${category}`;
  const res = await fetch(url)
  return console.log(res.json());
  
})

export const fetchCategory = createAsyncThunk("products/fetchCategory" , async() => {
  const res = await fetch(`${API}/products/categories`);
  return res.json()
})

export const fetchProductById = createAsyncThunk("products/fetchProductById" , async(id) => {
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
    setCategory:(state , action) => {
      state.selectedCategory = action.payload
    }
  },
  extraReducers:(builder) => {
    builder
    .addCase(fetchProducts.pending , (s) => {
      s.loding = true;
    })
    .addCase(fetchProducts.fulfilled , (s , a) => {
      s.loding = false; s.list = a.payload
    })
    .addCase(fetchProducts.rejected , (s) => {
      s.loding = false;
    })
    .addCase(fetchCategory.fulfilled , (s , a) => {
      s.categories = a.payload 
    })
    .addCase(fetchProductById.pending , (s) => {
      s.loding = true; s.selected = null;
    })
    .addCase(fetchProductById.fulfilled , (s , a) => {
      s.loding = false; s.selected = a.payload
    })
  }
})

export const {setCategory} = productSlice.actions

export default productSlice.reducer