import { useEffect, useMemo, useState } from "react";



function PUseMemo(){



    const[count , setCount] = useState(0);

    const [dark , setDark] = useState(true);



    const doubleCount = useMemo(() => {

        return (Loading(count))

    },[count]);



    const styletheme  = useMemo(() => {



        return({



            background: dark ? "white" : "black",

            color: dark ? "black" : "white"

        })

    } , [dark])



    useEffect(() => {



        console.log("iam theme");

       

    },[styletheme])



    const handleTheme = () => {



        setDark(!dark)

    }





    return(<>

   

    <h1>useMemo()</h1>

    <input type="number" name="" id="" value={count} onChange={(e) => { setCount(Number(e.target.value))}} />

    <br />

    <br />

    <p style={styletheme}>change theme : {doubleCount}</p>

    <br />

    <button onClick={handleTheme}>change theme</button>





    </>)

}



function Loading(count){



    for(let i = 0 ; i< 1000000000 ; i++){

    }



    return count *2

}

export default PUseMemo;