import { useNavigate } from "react-router-dom";
 
function Success(){
 
    const navigate = useNavigate();
 
    const handleNavigate = () => {
 
        navigate("/")
    }
 
    return(<>
    <h1>success page</h1>
    <button onClick={handleNavigate}>Home page</button>
    </>)
}
export default Success;