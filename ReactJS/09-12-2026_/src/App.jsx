import './App.css'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import { useState } from 'react'


function App() {

  const [editData , setEditData] = useState(null)

  return (
   <>
   <StudentForm editData={editData} clearEdit = {() => setEditData(null)}/>
   <StudentList onEdit={setEditData}/>
   </>
  )
}

export default App
