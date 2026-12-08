import {createSlice} from '@reduxjs/toolkit';

const initialState = 10

const countSlice = createSlice({
  name:'Count',
  initialState,
  reducers:{
    countIncrement:(state) => state + 1,
    countDecrement:(state) => state - 1,
    countReset:() => initialState
  }
})

export const {countIncrement , countDecrement , countReset} = countSlice.actions;

export default countSlice.reducer