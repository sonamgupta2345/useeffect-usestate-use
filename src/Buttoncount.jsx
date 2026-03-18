import React from 'react'
import { useState } from 'react'
export default function Buttoncount() {
    const[count, setCount]= useState(0)

    const increment =()=>{
        setCount(count+1)
    }

    const decrement = ()=>{
        setCount(count-1)
    }

  return (
    <div className='flex item-center justify-center gap-5'>
        <button onClick={increment}>+</button>
        <h1>{count}</h1>
        <button onClick={decrement}>-</button>
    </div>
  )
}
