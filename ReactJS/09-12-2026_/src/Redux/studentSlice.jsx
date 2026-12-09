import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    students: [],
    indexId:1
}

const StudentSlice = createSlice({
  name:'students',
  initialState,
  reducers:{
    addStudent(state , action){
      state.students.push({id:state.indexId , ...action.payload})
      state.indexId += 1
    },
    updateStudent(state , action){
      const index = state.students.findIndex((s) => s.id === action.payload.id)

      if(index !== -1) state.students[index] = action.payload
    },
    deleteStudent(state , action){
      const permission = confirm("Are You Sure you want to delete this data??")
      if(permission){
        state.students = state.students.filter((s) => s.id !== action.payload)
      }
      return;
    }
  }
})

export const {addStudent , updateStudent , deleteStudent} = StudentSlice.actions

export default StudentSlice.reducer