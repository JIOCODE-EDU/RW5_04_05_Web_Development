import { createSlice } from "@reduxjs/toolkit";

const SESSION_KEY = import.meta.env.VITE_SESSION_KEY;

const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

const initialState = {
  user:JSON.parse(localStorage.getItem(SESSION_KEY)) || null,
  error:null
}

const authSlice = createSlice({
  name:"auth",
  initialState,
  reducers:{
    register:(state , action) => {
      const {name , email , password}=  action.payload
      const users = getUsers();
      if(users.find((u) => u.email === email)){
        state.error = "Email aready registered";
        return;
      }
      users.push({name , email , password})
      localStorage.setItem("users" , JSON.stringify(users))
      state.error = null;
    },
    login:(state , action) => {
      const {email , password} = action.payload
      const found = getUsers().find((u) => u.emil === email && u.password == password)
      if(!found){
        state.error = "Wrong email or password";
        return;
      }
      state.user = {name:found.name , email:found.email}
      state.error = null;
      localStorage.setItem(SESSION_KEY,  JSON.stringify(state.user))
    },
    logout:(state) => {
      state.user = null;
      localStorage.removeItem(SESSION_KEY);
    },
    clearError:(state) => {
      state.error = null;
    }
  }
})

export const {register , login , logout , clearError} = authSlice.actions

export default authSlice.reducer