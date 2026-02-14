import { useEffect , useState } from "react";





//  useEffect create side effect to component like fetcing , timer , update dom



// case -1

// without state & dependence  

// useEffect will excute when component 1st mount

// function PUseEffect(){





//     // with dependence

//     useEffect(() => {



//         console.log("Iam coming from useEffect");

       

//     })



//     return(<>

   

//     <h1>useEffect()</h1>

//     </>)

// }





// without dependence  & with state

// after 1st mount & when ever state change , component re-render then useEffect excute

// function PUseEffect(){



//     const [count , setCount] = useState(0);





//     // with dependence

//     useEffect(() => {



//         console.log("Iam coming from useEffect");

       

//     })



//     return(<>

   

//     <h1>useEffect()</h1>

//     <h3>count : {count}</h3>

//     <button onClick={() => { setCount(count + 1 )}}>+</button>

//     </>)

// }







// case -2

// with empty dependence & state

// after 1st mount  , useEffect excute

// but even state change component re-render , the useEffect not excute

// function PUseEffect(){



//     const [count , setCount] = useState(0);





//     // with empty dependence

//     useEffect(() => {



//         console.log("Iam coming from useEffect");

       

//     },[])



//     return(<>

   

//     <h1>useEffect()</h1>

//     <h3>count : {count}</h3>

//     <button onClick={() => { setCount(count + 1 )}}>+</button>

//     </>)

// }







// case -3

// with dependence & state

// after 1st mount  , useEffect excute

// when ever state change , component re-render  check dependance value useEffect excute

// function PUseEffect(){



//     const [count , setCount] = useState(0);

//     const [fname , setFname ] = useState("");



//     useEffect(() => {



//         console.log("Iam coming from useEffect " + count);

       

//     },[count])



//     return(<>

   

//     <h1>useEffect()</h1>

//     <h3>count : {count}</h3>

//     <button onClick={() => { setCount(count+ 1)}}>+</button>

//     <input type="text" name="fname" id="fname" value={fname} onChange={(e) => { setFname(e.target.value)}} />



//     </>)

// }





// case -4

// with events  , when we add events , it will useEffect excute  when event occurs ,

// so it will added multiple events to browser , it will slow browser or web page

// hence we have to return event in useEffect , it will remove prev event

function PUseEffect(){



    const [width  ,setWidth] = useState(0);



    useEffect(() => {



        const resizehanlde = () => {



            setWidth(window.innerWidth);

        }



        window.addEventListener("resize" , resizehanlde);







        return( () => {



            console.log("Iam removing ");

           

            window.removeEventListener('resize' , resizehanlde)

        });

    })



    return(<>

    <h1>useEffect()</h1>

    <h3>width: {width}</h3>



    </>)

}







export default PUseEffect;



