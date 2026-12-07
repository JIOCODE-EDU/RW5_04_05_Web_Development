import React from 'react'
import SubCount from './SubCount'

const Count = ({count}) => {
  return (
    <>
    <div>Count : {count}</div>
    <SubCount count={count}/>
    </>
  )
}

export default Count