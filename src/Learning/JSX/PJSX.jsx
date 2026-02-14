import ReactDOM from 'react-dom';



// old way to element in jsx

// function PJSXs(){



//   return ReactDOM.createElement('h1' , {className: "heading"} , "hello wolrd");



// }





// old way to create nested element in jsx

// function PJSX(){

//   return ReactDOM.createElement("div" ,{className:"container"} , ReactDOM.createElement("h1" , {className: "heading"} ,"hello wolrd"))

// }





// return single line  html element

// function PJSX(){



//   return  <h1>hello wolrd</h1>



// }





// use parasynthesis for multiple line

// function PJSX(){



//     return( <h1>

//         hello wolrd

//     </h1>)

// }





// Rule-1 : it should  return single parent

// Rule-2 : it is better to use sematic HTML

// Rule-3 : element attributes should in camelcase

// Rule -4 : every element should be  self-closed



// function PJSX(){



//     return( <>

//     <div className="container">

//         <h1>Hello React JSX </h1>

//         <section className="container-section">

//             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>

//             <img src="" alt="react js" />

//         </section>

//     </div>

//     </>)

// }





// JSX in JS

function PJSX(){



    // with variable

    const firstname = "emma";

    const lastname = " watson";



    // with function

    const getDetails = () => {



        return `my learing react js with ${firstname} `;

    }



    // with obj

    const person = {



        name: "emma",

        age: 20,

        country: "usa",

        job: "IT consulatent"

    }



    return(<>

    <h1>Name : {firstname + lastname}</h1>

    <p>{getDetails()}</p>

    <p>Name: {person.name}</p>

    <p> my age : {person.age} </p>

    <p>living : {person.country}</p>

    <p> Job : {person.job}</p>

    </>)

}



export default PJSX;