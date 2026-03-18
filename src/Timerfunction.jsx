import React from 'react'
import { useState, useEffect } from 'react'

export default function timerfunction() {
  const [time, setTime]= useState(0)

  useEffect(()=>{
    const timer = setInterval(()=>{
      setTime((prev)=>prev+1)
    }, 1000)

    return ()=>{
      clearInterval(timer)
      console.log("timer stopped")
    }
  }, [])
   
  return <h1>{time}</h1>
}
