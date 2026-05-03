import React from 'react'
import { useState } from 'react'

export const Counter = () => {
    let a=10
    let number=0
    

    let [count,setCount]=useState(0)
    let [name,setName]=useState("Selva")

    function increase()
    {
        setCount(count+1)

    }
    function decrease()
    {
        setCount(count-1)

    }
    function reset()
    {
        setCount(count=0)

    }
  return (
    <div>
        <h1>This is Counter component {a*10}</h1>
        <h1>{count}</h1>
        <button onClick={increase}>increament</button>
        <button onClick={decrease}>Decreament</button>
        <button onClick={reset}>Reset</button>
        <br />
        <br />
        <h1>Name:{name}</h1>
        <button onClick={()=>{setName(name="Developer Selva")}}>Change name</button>








    </div>
  )
}
export default Counter;