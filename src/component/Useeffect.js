import { useEffect, useState  } from "react"


function Useeffect(){
    let [Count, SetCount] = useState(0)
    let [Count1, SetCount1] = useState(0)
    let[user,setUsers]=useState([])


    // useEffect(()=>{
    //     console.log("hello useeffect"+Count)
    // },[Count,Count1])

    useEffect(()=> {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then((data)=>{
            console.log(data)
            setUsers(data)
        }).catch(error => console.error(error));
    },[]);

    const changeCount= () =>{
        SetCount (Count+1)
    }

    const changeCount1= () =>{
        SetCount1 (Count1+1)
    }

    return(
        <>
        <div> 
            <h1>Counter{Count}</h1>
            <h1>Counter1:{Count1}</h1>
            <button onClick={changeCount}>button</button>
            <button onClick={changeCount1}>button</button>
        </div>

        <ul>
            {user.map((item)=>{
                return(
                    <>
                    <li>{item.title}</li>
                    </>
                )
            })}
        </ul>


        <table>
            <tr>
                <td>userId</td>
                <td>title</td>
                <td>body</td>
            </tr>
            {user.map((item)=>{
                return(
                    <>
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.title}</td>
                        <td>{item.body}</td>
                    </tr>
                    </>
                )
            })}
            
        </table>
        </>
    )
}

export default Useeffect