import { useReducer } from "react";



function PUseReducer(){



    const reducer = (state , action) => {



        if(action.type == "Person_Delete"){



            const newData = state.data.filter((item) => {



                return ( item.id != action.payload)

            })



            return({

                ...state ,

                data: newData,

                size: state.data.length -1

            })

        }





        return ({ ...state})

    };





    const initialObj = {



        data:[

            {id:"10233939" , fname: "emma" , age: 20 , loc:"usa" },

            {id:"1io3ii3" , fname: "john" , age: 24 , loc:"uk" },

            {id:"38u8u8u" , fname: "david" , age: 30 , loc:"russia" },

        ],



        size: 3



       

    }



  const [state , dispatch] = useReducer(reducer , initialObj);



  const handleDelete = (id) => {



     dispatch({



        type:"Person_Delete",

        payload: id

     })

  }



  console.log(state);



   



    return (<>

   

    <h1>useReducer()</h1>

    <br />

    <h1>userdata length   { state.size }</h1>

    <ul>

        {state.data.map((item) => {



            const {id , fname , age , loc} = item;



            return(<li key={id}>

                <div>fname : {fname}</div>

                <div>age : {age}</div>

                <div>loc : {loc}</div>

                <button  onClick={() => { handleDelete(id)}}>delete</button>

                <br />



            </li>)



        })}

    </ul>

    </>)

}



export default PUseReducer;