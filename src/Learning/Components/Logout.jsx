import { replace, useNavigate } from "react-router-dom"
 
function Logout(){
 
    const navigate = useNavigate();
 
    return(<>
   
    <h1>Logout Page</h1>
    <button onClick={() => {navigate('/' ,{replace: true})}}>Home</button>
    </>)
}
 
export default Logout;