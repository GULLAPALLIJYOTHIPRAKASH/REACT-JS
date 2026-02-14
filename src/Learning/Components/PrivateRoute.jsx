import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth"
 
function PrivateRoute({children}){
 
        const {username} = useAuth();
 
    if(!username){
 
        return <Navigate to="/login" />
    }
   
    return children;
}
 
export default PrivateRoute;