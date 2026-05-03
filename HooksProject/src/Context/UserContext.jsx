import { useContext } from "react";
import { createContext, useState } from "react";

let userContext=createContext()

let UserProvider=({children})=>{
    let [number,setNumber]=useState(0)
    let increasenumber=()=>{
        setNumber(number+1);
    }
    let decreasenumber=()=>{
        setNumber(number-1);
    }
    
    
    
    return(
        <userContext.Provider value={{sim:"Airtel",brand_width:"4G",tailktime:"Unlimited",valid:true,number,increasenumber,decreasenumber}}>
        {children}
        </userContext.Provider>
    )
    
}
export let usemyhook=()=>{
        return useContext(userContext)
    }
export default UserProvider;