import enhancedComponent from "./enhancedComponent";



function ClickComponent(props){





    const { count ,incrementHandle , id} = props



    console.log(id);

   







    return(<>

    <button onClick={incrementHandle }>click me count: {count}</button>

    </>)

}



export default enhancedComponent(ClickComponent , 5);