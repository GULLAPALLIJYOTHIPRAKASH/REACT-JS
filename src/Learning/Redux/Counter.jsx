import { useDispatch, useSelector } from "react-redux"

import { decrement, increment } from "./CounterSlice";



function Counter(){



    const count  = useSelector((state) => state.counter.value);



    const dispatch = useDispatch()

   

    console.log(count);

   

   



    return(<>

    <h1>Count : {count}</h1>

    <button onClick={() => dispatch(increment())}>increment</button>

    <button onClick={() => dispatch(decrement())}>decrement</button>

    </>)

}



export default Counter;