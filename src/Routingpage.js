import { Route, Routes } from "react-router-dom"
import Home from './component/Home'
import Contact from './component/Contact'
import Navbar from './component/Navbar'
import About from './component/About'
import Product from './component/Product'
import Shirt from './component/Shirt'
import Jeans from './component/Jeans'
import User from './component/User'
import Userdetails from './component/Userdetails'
import Useeffect  from './component/Useeffect'
import Callapi from "./component/Callapi"
import Fake from "./component/Fake"
import Edit from "./component/Edit"
import Lifecycle from "./component/Lifecycle"
import Materialui from "./component/Materialui"
import Task1 from "./component/Task1"
import Task2 from "./component/Task2"
import Assignment1 from "./component/Assignment1"
import Assignment2 from "./component/Assignment2"

function Routingpage(){
    return(
        <>
        <Navbar/>
        <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/contact'element={<Contact/>}/>
        <Route path='/about'element={<About/>}/>

        <Route path='/product'element={<Product/>}>
            <Route path="shirt" element={<Shirt/>}/>
            <Route path="jeans" element={<Jeans/>}/>
        </Route>

        <Route path="/user" element={<User/>}>
            <Route path=":id" element={<Userdetails/>}/>
            
        </Route>

        <Route path="/useeffect" element={<Useeffect/>}/>
        <Route path="/callapi" element={<Callapi/>}/>

        <Route path="/fake" element={<Fake/>}/>
        <Route path="/edit/:id" element={<Edit/>}/>
        
        <Route path="/lifecycle" element={<Lifecycle name="rohan"/>}/>
        <Route path="/materialui" element={<Materialui/>}/>

        <Route path="/task1" element={<Task1/>}/>
        <Route path="/task2" element={<Task2/>}/>

        <Route path="/assignment1" element={<Assignment1/>}/>
        <Route path="/assignment2" element={<Assignment2/>}/>


        </Routes>

        </>
    )
}

export default Routingpage