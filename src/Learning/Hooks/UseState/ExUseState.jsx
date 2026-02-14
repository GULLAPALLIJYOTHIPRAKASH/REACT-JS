import { useState } from "react";



// function ExUseState(){



//     const initialObj = {



//         firstName: "emma",

//         lastName: "waston",

//         age: 20,

//     }



//     // const [data , setData] = useState(initialObj);

//     // const handleFirstname = () => {



//     //     // it will copy previous data and update

//     //     setData({

//     //         ...data ,

//     //         firstName: "Harry"

//     //     })

//     // }



//     // const handleLastname =  () => {



//     //     // it will copy previous data and update

//     //     setData({



//     //         ...data,

//     //         lastName: "David"

//     //     })

//     // }



//     const[firstName , setFirstName] = useState("EMMA");

//     const [lastName , setLastName] = useState("Watson");

//     const[age , setAge] = useState(20);



//    const handleFirstname = () => {



//      setFirstName("John")

//    }



//    const handleLastname = () => {



//     setLastName("David");

//    }



//     return (<>

   

//     <h1>UseState Hook</h1>

//     <h3>My firstName is {firstName}</h3>

//     <button onClick={handleFirstname}>change Firstname</button>

//     <h3>My lastname is {lastName}</h3>

//     <button onClick={handleLastname}>change Lastname</button>

//     <h3>My age is {age}</h3>

//     </>)

// }





// function ExUseState(){



//     // with array



//     const initialList = [

//         {

//             id: "10102023",

//             firstname: "emma",

//             lastname: "watson",

//             age:20



//     },

//     {

//         id:"3938743u",

//         firstname:"john",

//         lastname:"david",

//         age: 20

//     },

//     {

//         id:"847473733",

//         firstname:"harry",

//         lastname:"nail",

//         age: 43

//     }

// ]



//         const [data , setData] = useState(initialList);



//         const handleDelete = (comingId) => {



//             // console.log(comingId);



//             const filterdata  = data.filter((item) => {



//                 return item.id != comingId

//             })



//             // console.log(filterdata);





//             setData( filterdata)

           



           





//         }



// return(<>

//   <ul className="container">

//     {



//         data.map((item) => {



//             const {firstname , lastname , age , id} = item



//             return (

//                 <li key={id} id={id}>

//                 <div>

//                    firstname : <strong>{firstname}</strong>

//                     <br />

//                     lastname : <strong>{lastname}</strong>

//                     <br />

//                     age : <b>{age}</b>  

//                 </div>

//                 <button onClick={() => { return( handleDelete(id))}}>delete</button>

//                 <br />      

//                 </li>

//             )

//         })



//     }

   

//   </ul>

// </>)

// }





function ExUseState(){



    // with boolean



    const [show , setShow] = useState(false);



    const handlePopup = () => {



        setShow(!show)

    }



    return(<>

    <h1>Hello React</h1>

    {

        show &&  <div>Lorem ipsum dolor  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio aperiam illo a amet incidunt perferendis ullam architecto blanditiis temporibus quo provident repudiandae ratione, porro atque. Laborum, saepe! Consequatur, expedita laborum.sit amet consectetur adipisicing elit. Culpa expedita omnis cupiditate praesentium velit,</div>

    }

    <button onClick={handlePopup}>{show ? "show" : "hide"} popup</button>

    </>)

}

export default ExUseState;