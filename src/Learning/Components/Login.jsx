import { useState } from "react";
import { useAuth } from "./useAuth";
import { useNavigate } from "react-router-dom";
 
function Login(){
 
    const [name , setName ] = useState("");
    const { login} = useAuth();
    const navigate  = useNavigate();
   
    console.log(login);
   
 
    return(<>
    <h1>Login Page</h1>
    <input type="text" name="name" id="name" placeholder="username" value={name} onChange={(e) => { setName(e.target.value)}} />
    <button onClick={ () => { login(name); navigate('/', {replace: true}) }}>Login</button>
    </>)
}
export default Login;