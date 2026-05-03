import React from "react"
import { useState } from "react"

function App()
{
  let [todos,setTodo]=useState([])
  let [data,setdata]=useState("")
  let [editindex,seteditindex]=useState(null)

  function addTodo()
  {
    if(data.trim()==="") return;
    if(editindex==null)
      setTodo([...todos,data])
    else{
      //!update
      let updated=[...todos]
      updated[editindex]=data;
      setTodo(updated)
      seteditindex(null)
    }
    setdata("")
  }

  function deleteTodo(index)
  {
    let updatetodo=todos.filter((ele,currentindex)=>currentindex!=index)
    setTodo(updatetodo)
  }
  function edittodo(index)
  {
    setdata(todos[index])
    seteditindex(index)
    
  }
  return (
    <div className="outer">

      <h1>Todo Application</h1>
      <div className="search">
        <input type="text" value={data} onChange={(e)=>setdata(e.target.value)}/>
        <button onClick={addTodo}>

          {
            (editindex==null)?"Add":"update"

          }
        </button>
       
      </div>

      <main>
        <ul>
      {

        todos.map((ele,index)=>{

          return(
            <li key={index}>{ele}
            <button onClick={()=>{deleteTodo(index)}}>Delete</button>
            <button onClick={()=>{edittodo(index)}}>Edit</button></li>
          )
        })
      }
      </ul>
      </main>



    </div>
  )
}

export default App