import React from 'react'
import Backgroundcolorchange from './backgroundcolorchange'
import Count from './count'
import Forminputvalue from './Forminputvalue'
import Timerfunction from './timerfunction'
import Buttoncount from './Buttoncount'

export default function App() {
  return (
    <div>
      <Buttoncount/>
          <Timerfunction />   
      <Forminputvalue/>
       < Count/> 
      <Backgroundcolorchange /> 
    </div>
  )
}
