import React from 'react'

export const Student = (props) => {

    let {name,age}=props
  return (
    <div>
        <h1>Name:{name}</h1>
        <h1>Age:{age}</h1>


    </div>
  )
}
export default Student
