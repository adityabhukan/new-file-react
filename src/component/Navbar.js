import { NavLink } from "react-router-dom";
import "./css/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/Contact">Contact</NavLink>
      <NavLink to="/About">About</NavLink>
      <NavLink to="/Product">Product</NavLink>
      <NavLink to="/User">User</NavLink>
      <NavLink to="/Useeffect">Useeffect</NavLink>
      <NavLink to="/Fake">Form</NavLink>
      <NavLink to="/Edit">Edit</NavLink>
      <NavLink to="/Lifecycle">Lifecycle</NavLink>
      <NavLink to="/Materialui">Materialui</NavLink>
      <NavLink to="/Task1">Task1</NavLink>
      <NavLink to="/Task2">Task2</NavLink>
      <NavLink to="/Assignment1">Assignment1</NavLink>
      <NavLink to="/Assignment2">Assignment2</NavLink>
    </nav>
  );
}

export default Navbar;
