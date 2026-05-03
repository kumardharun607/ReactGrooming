import { Children } from "react"
import { I_use_usercontext } from "./Component/I_use_usercontext"
import UserProvider from "./Context/UserContext"
import { UseReducerExample } from "./UseReducerExample"
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Navbar from "./Component/Navbar"
import I_use_usercontext2 from "./Component/I_use_usercontext2"
import  {UserefExample } from "./Component/UserefExample"


function App() {
 

  return (
      //  {/* <UseReducerExample/> */}
    <>
 
    <UserProvider>
 
{/* <I_use_usercontext/> 
<I_use_usercontext2/>  {/*what ever element you inside our userProvide that element will use our cutom hook to use whatever needed from the contextapi} */}

   <BrowserRouter>


       <Navbar/>{/**whatever you want to display comon for the page you will show here */}

          <Routes>
            <Route path='/' element={ <h1>Go any where</h1> }></Route>
                <Route path='/I_use_usercontext' element={ <I_use_usercontext/> }></Route>
                <Route path='/I_use_usercontext2' element={ <I_use_usercontext2/> }></Route>
                <Route path='/Useref' element={ <UserefExample/>}></Route>
                <Route path='/UseReducerExample' element={ <UseReducerExample/>}></Route>
                
                
          </Routes>

      </BrowserRouter>

   
</UserProvider>
    
      </>
  )
}

export default App
