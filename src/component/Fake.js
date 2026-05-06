import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./fake.css";

function Fake(){

    const [username,setusername]=useState('');
    const [email,setemail]=useState('');
    const [password,setpassword]=useState('');
    const [mobile,setmobile]=useState('');
    const [selectvalue,setselectvalue]=useState('');
    const [selectgender,setselectgender]=useState('');
    const navigate = useNavigate();


    console.log(selectvalue)


    const handleSubmit=(e)=>{
        e.preventDefault();
        axios.post('http://localhost:8080/reactform',{
            _id:Math.floor(Math.random()*1000),
            username:username,
            email:email,
            password:password,
            mobile:mobile,
            gender:selectgender,
            subject:selectvalue
        }).then((res)=>{
            console.log(res)
            if(res.statusText==='OK'){ 
                navigate('/') 
            }
        }).catch((e)=>{
            console.log(e)
        })


    }
    return(
        <>
        <h1> Form Page</h1>
        <form onSubmit={handleSubmit}>

        <label>Enter Username</label>
        <input type="text" name="username" value={username} onChange={(e)=>setusername(e.target.value)} placeholder="Username"/><br/>

        <label>Enter email</label>
        <input type="text" name="email" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Email"/><br/>

        <label>Enter Password</label>
        <input type="text" name="password" value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="Password"/><br/>
        

        <label>Enter Mobile No</label>
        <input type="text" name="mobile" value={mobile} onChange={(e)=>setmobile(e.target.value)} placeholder="mobile number"/><br/>
        

        <label>select subject</label>
        <input type="checkbox" name="java" value="java" onChange={(e)=>setselectvalue(e.target.value)}/>Java
        <input type="checkbox" name="php" value="php" onChange={(e)=>setselectvalue(e.target.value)}/>php
        <input type="checkbox" name="react" value="react" onChange={(e)=>setselectvalue(e.target.value)}/> 
        <input type="checkbox" name="python" value="python" onChange={(e)=>setselectvalue(e.target.value)}/><br/>

        <label>Select Gender</label>
        <input type="radio" name="gender" value="male" onChange={(e)=>setselectgender(e.target.value)}/>Male
        <input type="radio" name="gender" value="female" onChange={(e)=>setselectgender(e.target.value)}/>Female  <br/>
        <input type="submit" name="Register" value="Register"/>   

        </form>
        </>
    )
}

export default Fake