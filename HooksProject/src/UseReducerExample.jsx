import React from 'react'
import { useReducer } from 'react'

export const UseReducerExample = () => {
    let reducer=(state,action)=>{
        if(action.type=="Increament")
        {
            return {count:state.count+1}
        }
        else if(action.type=="Decreament")
        {
            return {count:state.count-1}
        }
        if(action.type=="Reset")
        {
            return {count:0}
        }
    }

    let [state,dispatch]=useReducer(reducer,{count:0})
  return (
    <div>


        <h1>{state.count}</h1>
        <button onClick={()=>{dispatch({type:"Increament"})}}>Increament</button>
        <button onClick={()=>{dispatch({type:"Decreament"})}}>Decreament</button>

        <button onClick={()=>{dispatch({type:"Reset"})}}>Reset</button>

    </div>
  )
}
