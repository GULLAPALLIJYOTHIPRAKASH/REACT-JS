import { useState } from "react"





const enhancedComponent = (OriginalComponent , val) => {



    const NewComponent = (props) => {



        const [count , setCount] = useState(0);

        const incrementHandle = () => {



            setCount(count + val);

        }



        return(<OriginalComponent  count={count} incrementHandle={incrementHandle} id={props.id}/>)





    }



    return  NewComponent;

}



export default enhancedComponent;