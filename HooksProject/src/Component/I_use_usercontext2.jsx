import React from 'react'
import { usemyhook } from '../Context/UserContext'

const I_use_usercontext2 = () => {
    let {number,increasenumber,decreasenumber}=usemyhook()
  return (
    <div>
<h1>{number}</h1>
<button onClick={()=>{increasenumber()}}>Increase Number</button>
<button onClick={()=>{decreasenumber()}}>Decrease Number</button>

    </div>
  )
}

export default I_use_usercontext2