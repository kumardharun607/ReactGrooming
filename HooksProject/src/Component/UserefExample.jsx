

import React,{ useRef, useState } from 'react'
import { usemyhook } from '../Context/UserContext'
export const UserefExample = () => {
    let divref=useRef()
    let num=useRef(0)
    let {sim,number,increasenumber,decreasenumber,valid}=usemyhook()
    let changecolor=()=>
    {
        console.log(divref);
        divref.current.style.backgroundColor="red"
        divref.current.style.height="700px"
        divref.current.style.width="600px"

        
    }
    let changecolor2=()=>
    {
        console.log(divref);
        divref.current.style.backgroundColor="green"
        divref.current.style.height="700px"
        divref.current.style.width="600px"

        
    }
  return (
    <div >
        <div className='outer' ref={divref}>
            <table onMouseEnter={()=>{changecolor()}} onMouseLeave={()=>{changecolor2()}} ref={divref} border={"1px "} height="700px" width={"600px"}>
                <h1>Hey guy Iam also coming from Context Because Iam present in inside the Context API...😎😎😎😎</h1>
                <table align='center' border={"1px skyblue"}>
                    <h1>Sim:{sim}</h1>
                    {valid && <p>hello from valid</p>}
                    <h1>Number:{number}</h1>
                    <button onClick={()=>{increasenumber()}}>Increase number</button>
                    <p></p>
                    <button onClick={()=>{decreasenumber()}}>Decrease number</button>
                </table>
            </table>

            <button onMouseEnter={()=>{changecolor()}} onMouseLeave={()=>{changecolor2()}}>Change color</button>
            <h1>Create UserRef with initial value also.....{num.current=9}</h1>

        </div>







    </div>
  )
}



