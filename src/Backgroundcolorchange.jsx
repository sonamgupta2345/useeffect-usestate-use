import React from 'react'
import { useState } from 'react'

export default function backgroundcolorchange() {
    const [color, setColor] = useState("pink")

  return (
    <div 
    style={{backgroundColor: color, height:"100vh"}}
    >
        <button onClick={()=>setColor("blue")}
            className='bg-black text-5xl text-white'>background</button>

    </div>
  )
}
