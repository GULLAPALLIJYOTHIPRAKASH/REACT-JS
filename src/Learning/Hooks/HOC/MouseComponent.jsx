import enhancedComponent from "./enhancedComponent";


function MouseComponent(props){





    const { count ,incrementHandle , id} = props



    console.log(id);

   





    return(<>

    <h3 onMouseEnter={incrementHandle }>click me count: {count}</h3>

    </>)

}



export default enhancedComponent(MouseComponent , 10);