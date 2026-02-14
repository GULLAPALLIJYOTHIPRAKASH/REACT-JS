import { Link, Outlet } from "react-router-dom";
 
function Projects(){
 
    return(<>
    <h1>Project Page</h1>
    <br />
    <div >
        <Link style={{marginRight:"10px"}} to='/projects/new' >New Project</Link>
     
        <Link style={{marginRight:"10px"}} to='/projects/future'>Future Project</Link>
    </div>
    <br />
    <Outlet/>
    </>)
}
 
export default Projects;