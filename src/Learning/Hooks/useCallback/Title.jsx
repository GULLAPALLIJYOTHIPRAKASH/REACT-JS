import React from "react";
 
function Title({text , number}){
 
    console.log(`${text} title render`);
   
 
    return(<>
   
    <h3>{text } : {number}</h3>
    </>)
 
}
 
export default React.memo(Title);