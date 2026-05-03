import React from 'react'
import { usemyhook } from '../Context/UserContext'

export const I_use_usercontext = () => {
     let {sim,number,increasenumber,decreasenumber}=  usemyhook()
     console.log(usemyhook());
     console.log("*************************");
     
     console.log(sim);
     
     
    
  return (
    <div>
        <h1>Hello:{sim}</h1>
        <h1>{number}</h1>
<button onClick={()=>{increasenumber()}}>Increase Number</button>
<button onClick={()=>{decreasenumber()}}>Decrease Number</button>
    </div>
  )
}
