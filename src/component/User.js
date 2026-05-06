import {Link} from "react-router-dom" 
function User(){
    return(
        <>
        <Link to="/user/1">user1</Link>
        <Link to="/user/2">user2</Link>
        <Link to="/user/3">user3</Link>

        </>
    )
}

export default User