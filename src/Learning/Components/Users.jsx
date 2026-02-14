import { Link } from 'react-router-dom';
import  {userdata} from '../../data.js'
function Users(){
 
    return(<>
   
    <h1>UserPage</h1>
    <ul>
    {
        userdata.map((item) => {
 
            const {id , name} = item ;
 
            return(<li key={id}>
                <Link to={`/users/${id}`}>{name}</Link>
            </li>)
        })
    }
    </ul>
    </>)
}
export default Users;