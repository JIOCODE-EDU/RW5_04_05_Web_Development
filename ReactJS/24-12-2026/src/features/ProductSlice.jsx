import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3000/products"

export const fetchProducts = createAsyncThunk("products/fetchProducts" , async() => {
  // const url = category === "all" ? `${API}/products`:`${API}/category/${category}`;
  const res = await fetch(API)
  return res.json()
})

export const fetchCategory = createAsyncThunk("products/fetchCategory" , async() => {
  const res = await fetch(`${API}/products/categories`);
  return res.json()
})

export const fetchProductById = createAsyncThunk("products/fetchProductById" , async(id) => {
  const res = await fetch(`${API}/${id}`)
  return res.json()
})

const productSlice = createSlice({
  name:'products',
  initialState:{
    list:[],
    categories:[],
    selected:null,
    selectedCategory:"all",
    loading:false
  },
  reducers:{
    setCategory:(state , action) => {
      state.selectedCategory = action.payload
    }
  },
  extraReducers:(builder) => {
    builder
    .addCase(fetchProducts.pending , (s) => {
      s.loading = true;
    })
    .addCase(fetchProducts.fulfilled , (s , a) => {
      s.loading = false; s.list = a.payload
    })
    .addCase(fetchProducts.rejected , (s) => {
      s.loading = false;
    })
    .addCase(fetchCategory.fulfilled , (s , a) => {
      s.categories = a.payload 
    })
    .addCase(fetchProductById.pending , (s) => {
      s.loading = true; s.selected = null;
    })
    .addCase(fetchProductById.fulfilled , (s , a) => {
      s.loading = false; s.selected = a.payload
    })
  }
})

export const {setCategory} = productSlice.actions

export default productSlice.reducer