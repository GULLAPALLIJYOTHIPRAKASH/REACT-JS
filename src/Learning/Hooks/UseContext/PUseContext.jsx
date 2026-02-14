import { useState } from "react";



function Child(props){



    return(<>

   

    <h1>child</h1>



    <p>count : {props.count}</p>

    </>)

}



function PUseContext(){



    const [count , setCount] = useState(0);



    return(<>

    <h1>Parent</h1>



    <button id="btn" onClick={() => { setCount(count + 1)}}>plus</button>

    <br />

    <br />

    <Child count={count}/>

    </>)

}



export default PUseContext;