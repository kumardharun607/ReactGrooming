import React, { useReducer, useState } from 'react'
import { usemyhook } from '../Context/UserContext'

const UseReducerExample = () => {

      
    let reducer_function=(state,action)=>{
      


      
            switch(action.type)
            {
                case "Increament":
                    {count:state.count+1};
                case "Decreament":
                    return {count:state.count-1};
                case "Reset":
                    return {count:0};
            }
        



    }
    let [state,dispatch]=useReducer(reducer_function,{count:0})
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>{dispatch({type:"Increament"})}}>Increament</button>
        <button onClick={()=>{dispatch({type:"Decreament"})}}>Decreament</button>
        <button onClick={()=>{dispatch({type:"Reset"})}}>Reset</button>




    </div>
  )
}

export default UseReducerExample