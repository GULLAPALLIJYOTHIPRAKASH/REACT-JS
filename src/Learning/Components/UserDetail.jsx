import { useParams } from 'react-router-dom'
import  {userdata} from '../../data.js'
 
function UserDetail(){
 
    const {userid} = useParams();
 
    const item = userdata.find((item) => {
 
        return item.id == userid
    })
 
    return(<>
    <h1>User Details</h1>
    <div className="profile">
        <h2>Name: {item.name}</h2>
        <h2>Email : {item.email}</h2>
        <h2>City : {item.address.city}</h2>
    </div>
    </>)
}
export default UserDetail;