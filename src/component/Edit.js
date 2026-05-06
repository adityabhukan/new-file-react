import { useEffect ,useState} from "react";
import { useNavigate ,useParams} from "react-router-dom";
import axios from "axios";


function Edit(){

        const {id}=useParams();     
        console.log(id)
        const [alldata,setdata]= useState([]) 

 const [username,setusername]=useState('');
    const [email,setemail]=useState('');
    const [password,setpassword]=useState('');
    const [mobile,setmobile]=useState('');
    const [selectvalue,setselectvalue]=useState('');
    const [selectgender,setselectgender]=useState('');
    const navigate = useNavigate();

    
    console.log(selectvalue)

    useEffect(()=>{
axios.get(`http://localhost:8080/getdata/${id}`)
        .then(res => setdata(res.data[0]))
        .catch(err=>console.log(err))
},[id])

    // const handleSubmit=(e)=>{
    //     e.preventDefault();
    //     axios.post('http://localhost:8080/reactform',{
    //         _id:Math.floor(Math.random()*1000),
    //         username:username,
    //         email:email,
    //         password:password,
    //         mobile:mobile,
    //         gender:selectgender,
    //         subject:selectvalue
    //     }).then((res)=>{
    //         console.log(res)
    //         if(res.statusText==='OK'){ 
    //             navigate('/') 
    //         }
    //     }).catch((e)=>{
    //         console.log(e)
    //     })

const handleSubmit=(e)=>{
    e.preventDefault();
    axios.put(`http://localhost:8080/reactform/${id}`,alldata)
    .then(res=>{
        alert("data Updated!")
        navigate('/')
    }).catch((e)=>{
        console.log(e)
    })
}

    return(
        <>
        <h1> Form Page</h1>
        <form onSubmit={handleSubmit}>

        <label>Enter Username</label>
        <input type="text" name="username" value={alldata.username} onChange={(e)=>setdata({...alldata, username:e.target.value})}  placeholder="Username"/><br/>

        <label>Enter email</label>
        <input type="text" name="email" value={alldata.email} onChange={(e)=>setemail({...alldata, email:e.target.value})} placeholder="Email"/><br/>

        <label>Enter Password</label>
        <input type="text" name="password" value={alldata.password} onChange={(e)=>setpassword({...alldata, password:e.target.value})} placeholder="Password"/><br/>
        

        <label>Enter Mobile No</label>
        <input type="text" name="mobile" value={alldata.mobile} onChange={(e)=>setmobile({...alldata, mobile:e.target.value})} placeholder="mobile number"/><br/>
        

        <label>select subject</label>
        <input type="checkbox" name="java" value={alldata.java} onChange={(e)=>setselectvalue({...alldata, java:e.target.value})}/>Java
        <input type="checkbox" name="php" value={alldata.php} onChange={(e)=>setselectvalue({...alldata, php:e.target.value})}/>PHP
        <input type="checkbox" name="react" value={alldata.react} onChange={(e)=>setselectvalue({...alldata, react:e.target.value})}/>React 
        <input type="checkbox" name="python" value={alldata.python} onChange={(e)=>setselectvalue({...alldata, python:e.target.value})}/>Python<br/>

        <label>Select Gender</label>
        <input type="radio" name="gender" value={alldata.male} onChange={(e)=>setselectgender({...alldata, male:e.target.value})}/>Male
        <input type="radio" name="gender" value={alldata.female} onChange={(e)=>setselectgender({...alldata, female:e.target.value})}/>Female  <br/>
        <input type="submit" name="Register" value="Register"/>   

        </form>
        </>
    )
}
export default Edit

