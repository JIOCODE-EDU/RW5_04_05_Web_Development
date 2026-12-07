import './App.css'
import { useSelector , useDispatch } from 'react-redux'
import { itemIncrement , itemDecrement, itemReset } from './Redux/ItemAction';


function App() {

  const count = useSelector(state => state)

  const dispatch = useDispatch()

  console.log(count);
  

  return (
    <>
      <div>Count : {count}</div>
      <button onClick={() => dispatch(itemIncrement({type:'INCREMENT'}))}>Increment</button>
      <button onClick={() => dispatch(itemDecrement({type:''}))}>Decrement</button>
      <button onClick={() => dispatch(itemReset({type:'RESET'}))}>Reset</button>
    </>
  )
}

export default App
