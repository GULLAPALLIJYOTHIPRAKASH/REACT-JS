import { useEffect, useRef, useState } from "react";



function PuseRef(){



    const [typing , setTyping] = useState("");



    // const [count , setCount] = useState(0)

    const count = useRef(0);

    const ele = useRef("");



    useEffect(() => {



        count.current +=1;

       

        // inifinte loop

        // setCount(prev => prev + 1)

    })



    const focus = () => {



        ele.current.focus();

        console.log(ele.current);

       

    }



    return(<>

    <h1>useRef()</h1>

    <input type="text" name="" id="" value={typing} onChange={(e) => { setTyping(e.target.value)}}  ref={ele}/>

    <h3>typing letter : {count.current}</h3>

    {/* <h3>typing letter : {count}</h3> */}

    <button onClick={focus}>focus</button>



   

    </>)

}



export default PuseRef;