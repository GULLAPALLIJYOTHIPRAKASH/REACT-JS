import { use } from "react";

import { useEffect, useState } from "react";



function Fectching_API(){



    const [ userData , setUserData] = useState([]);

    const [isLoading , setIsLoading] = useState(false);

    const [isError , setIsError] = useState({

        status: false , msg:""

    })

    const ApiUrl = "https://jsonplaceholder.typicode.com/users"



  const fecthingUsers = async (ApiUrl) => {



    setIsLoading(true);

    setIsError({

      status: false,

      msg:""

    })



   try{



    const req = await fetch(ApiUrl);

    const resp  = await req.json();

    setUserData(resp);

    setIsLoading(false);

    setIsError({status: false , msg: ""});



    if(req.status == 404 ){



      throw new Error("Data not found")

    }

   }

   catch(error){



    setIsLoading(false);

    setIsError({status: true , msg:  error.message || "something went wrong please retry"});





   }

  }



  useEffect(() => {



    fecthingUsers(ApiUrl);

  } , [])



    return(<>

    <h1>fecthing with useEffect()</h1>

    {isLoading && !isError?.status && <h3>Loading.......!</h3> }

    {!isLoading && isError?.status && <h3 style={{textAlign: "center" , color:"red"}}>{isError.msg}</h3>}

    <ul>

      { userData.length > 0 &&

        userData.map((item) => {



          const {id , name  , email } = item;



          return(<li key={id}>

            <div>{name}</div>

            <div>{email}</div>

          </li>)

        })

      }

    </ul>

    </>)

}



export default Fectching_API;