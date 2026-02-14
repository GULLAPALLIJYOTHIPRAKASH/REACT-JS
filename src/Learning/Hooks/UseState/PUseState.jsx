import { useState } from "react";



function PUseState(){



    // it return array with defualt value and function

    // console.log(useState());

    const  [ count , setCount ] = useState(0);

   

const handlePlus = () => {



    // setCount(count + 1);

    // setCount(count + 1);



    setCount((prev) => {



         return( prev + 1);

    })



   

//     setCount((prev) => {



//         return( prev + 1);

//    })

}





const handleMinus = () => {



    setCount(count - 1);

}

   



    return(<>

    <h1>React hooks</h1>

    <button onClick={handlePlus}>plus</button>

    <h2>count : {count}</h2>

    <button onClick={handleMinus}>minus</button>

    </>)

}



export default PUseState;