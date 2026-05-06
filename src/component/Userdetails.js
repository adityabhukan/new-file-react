import { useParams } from "react-router-dom"

function Userdetails(){
    const userid= useParams();
        console.log(userid);
        console.log(userid.id);
    return(
        <>
        <h1> Userdetails page{userid.id}</h1>
        
        </>
    )
}

export default Userdetails