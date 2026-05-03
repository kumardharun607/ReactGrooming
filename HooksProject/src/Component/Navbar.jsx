import React from 'react'
import { Link } from 'react-router-dom'
import { usemyhook } from '../Context/UserContext'

const Navbar = () => {
    let {sim}=usemyhook()
    console.log(sim+"👨");
    
  return (
    <nav>

        <Link target='blank' to="/I_use_usercontext">Use Context 1</Link> <br />
        <Link target='_self' to="/I_use_usercontext2">Use Context 2</Link><br />
        <Link target='_top' to="/Useref">Use Ref</Link><br />
        <Link to="/UseReducerExample">UseReducerExample</Link>

    </nav>
  )
}

export default Navbar