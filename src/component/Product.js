import { Link, Outlet } from "react-router-dom"

function Product(){
    return(
        <>
        <nav>
            <Link to="shirt">Shirt</Link>
            <Link to="jeans">Jeans</Link>
        </nav>
        <Outlet/>
        </>
    )
}

export default Product