import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from 'react-router-dom';


function Home(){

    const [data,setdata]=useState([])


     function getData(){
        axios.get('http://localhost:8080/formdata')
        .then((response)=>{
            setdata(response.data);
        }).catch((e)=>{
            console.log(e)
        })
    }
    
    useEffect(()=>{
        getData();
    },[])

        function handleDelete(id){
        axios.delete(`http://localhost:8080/delRecord/${id}`)
        .then((res)=>{
            getData()
        }).catch((e)=>{
         console.log(e)
        })
    }

    return(
        <>
        <h1> Home Page</h1>
        <table>
            <tr>
                <td>Name</td>
                 <td>email</td>
                 <td>password</td>
                 <td>Status</td>
            </tr>
            {data.map((item)=>{
                return(
                    <>
                    <tr>
                        <td>{item.username}</td>
                        <td>{item.email}</td>
                       <td>{item.password}</td>
                      

                        <td><Link to={`/edit/${item._id}`}><button>Edit</button></Link></td>
                        <td><button onClick={()=>{ if (window.confirm('Are you Sure to delete'))
                        {handleDelete(item._id) }}}>Delete</button></td>

                        </tr>
                    </>
                )
            })}
        </table>
        
        </>
    )
}

export default Home