import { useNavigate } from "react-router-dom"
 
function NotFound(){
 
    const navigate = useNavigate();
 
    return(<>
    <h1>Page not found</h1>
    <button onClick={() => { navigate("/")}}>Back </button>
    </>)
}
 
export default NotFound;