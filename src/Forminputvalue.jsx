import React from 'react'
import { useState } from 'react'

export default function Forminputvalue() {
  const [name, setName]=useState("")
  return (
    <div>
      <input type="text" placeholder='enter a number' onChange={(e)=>setName(e.target.value)}/>
      <h3>name show = {name}</h3>
    </div>
  )
}



// Form Input ka Value Show Karna



// onChange se state update hoti hai
//  State screen par show hoti hai