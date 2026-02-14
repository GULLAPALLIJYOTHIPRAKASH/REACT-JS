import { useEffect, useState } from "react";



function useFetch(url){



    const [data , setData] = useState([]);

    const[Loading , setLoading] = useState(true);

    const [isError , setIsError] = useState({status: false , msg:""})



    const fetch_api =  async (url) => {



        setLoading(true)

        setIsError({status: false , msg:""})



        try {



            const request = await fetch(url);

            const response = await request.json();



            setData(response);



            setLoading(false);

            setIsError({status: false , msg:""});



            if(request.status == 404){



                throw new Error("data not found");

            }

           

        } catch (error) {



            setLoading(false)

            setIsError({status: true , msg:  error.message ||"something went wrong" })

           

        }

       

       

    }



    useEffect(() => {



        fetch_api(url)



    },[])



    return([data , Loading , isError]);

}



export default useFetch;