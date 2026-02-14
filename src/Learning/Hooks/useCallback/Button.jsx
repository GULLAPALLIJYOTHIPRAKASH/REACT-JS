import React from "react";







function Button({clickhandler, text}){



    console.log(`${text} button render`);



    return(<>

   

    <button onClick={clickhandler}> {text}</button>

    </>)

   





}



export default React.memo(Button);



