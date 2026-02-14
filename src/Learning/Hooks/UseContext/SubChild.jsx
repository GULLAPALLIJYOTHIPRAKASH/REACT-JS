import { useContext } from "react";

import { UserContext } from "./userContext";



function SubChild(){



    const data  = useContext(UserContext)



    return(<>

   

    <h1>Subchild Component</h1>

    <p>Fname :{data.fname}</p>

    <p>Job : {data.job}</p>

    <p>loc: {data.loc}</p>

    </>)

}



export default SubChild;