import { useNavigate } from "react-router-dom";
 
function Home(){
 
    // programmatiely navigate
    const navigate = useNavigate();
 
    const handleNavigate = () => {
 
        navigate("/success");
    }
 
    return(<>
    <h1>home page</h1>
    <button onClick={handleNavigate}>Success Page</button>
    </>)
}
 
export default Home;