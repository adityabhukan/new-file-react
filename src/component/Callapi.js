import { useEffect } from "react"

function Callapi(){

useEffect(()=>{
    fetch("http://localhost:8080/user").then((res)=>{
        return res.json()
    }).then((data)=>{
        console.log(data)
    }).catch((err)=>{
        console.log(err)
    })
})

    return(
        <>
        
        </>
    )
}

export default Callapi