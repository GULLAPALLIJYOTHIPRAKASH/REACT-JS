import useFetch from "./useFetch";

import usePageTitleCount from "./usePageTitleCount";



function PCustomHook(){



    const [count , MinusCount , PlusCount] = usePageTitleCount(10);

    const [data , Loading , isError] = useFetch("https://jsonplaceholder.typicode.com/users");



    console.log(isError);

   



   

   



    return(<>

   

    <h1>custom Hook</h1>

    <h3>count{count}</h3>

    <button onClick={PlusCount}>plus</button>

    <button onClick={MinusCount}>minus</button>

    {Loading && !isError?.status  && <h1>Loading......!</h1>}

    {!Loading && isError?.status && <h1>{isError.msg}</h1>}

    {

        !Loading &&  !isError?.status && data.length > 0 && <ul>

        {



            data.map((item) => {



                return(<li key={item.id}>

                    <h3>{item.name}</h3>

                    <h3>{item.email}</h3>

                </li>)

            })

           

        }

     </ul>

    }

   

    </>)

}



export default PCustomHook;