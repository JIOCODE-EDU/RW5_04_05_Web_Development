import './App.css'
import { useSelector , useDispatch } from 'react-redux'
import { countIncrement , countDecrement , countReset } from './Redux/countSlice'


function App() {

  const count = useSelector(state => state)

  const dispatch = useDispatch()

  console.log(count);
  

  return (
    <>
      <div>Count : {count}</div>
      <button onClick={() => dispatch(countIncrement())}>Increment</button>
      <button onClick={() => dispatch(countDecrement())}>Decrement</button>
      <button onClick={() => dispatch(countReset())}>Reset</button>
    </>
  )
}

export default App
