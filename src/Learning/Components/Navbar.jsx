import { Link, NavLink } from "react-router-dom";
import { useAuth } from "./useAuth";
import { use } from "react";
 
function Navbar(){
 
    const styleActive = (obj) => {
 
       
 
        return({
 color: obj.isActive ? "black" : "none",
 fontWeight: obj.isActive ? "bold" : "none"
 
        })
    }
 
    const {username , logout} = useAuth();
 
    console.log(username);
   
 
    return(<>
    <nav>
        {/* <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link> */}
        {/* <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink> */}
        <NavLink  style={styleActive}to="/">Home</NavLink>
        <NavLink  style={styleActive}to="/about">About</NavLink>
        <NavLink  style={styleActive}to="/contact">Contact</NavLink>
        <NavLink style={styleActive} to="/projects">Projects</NavLink>
        <NavLink style={styleActive} to="/users">Users</NavLink>
        {
            username ? <NavLink style={styleActive} onClick={() => { logout()}} to='/logout'>Logout</NavLink> :
              <NavLink style={styleActive} to='/login'>Login</NavLink>
        }
    </nav>
    </>)
}
export default Navbar;