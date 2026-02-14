import { useEffect, useReducer, useState } from "react";



function EXuseReducer(){



    const url = "https://jsonplaceholder.typicode.com/users";



    const initialObj = {



        userData: [],

        isLoading: true,

        isError: {status: false , msg: ""},

        isEditing: {status: false , name:"" , email:"" , id:""}

    }



    const reducer = (state , action) => {



        if(action.type == "Fetch_Data"){



            console.log(action);

           



            return({

                ...state ,

                userData: action.payload

            })

        }



        else if(action.type == "Loading"){



            return({



                ...state,

                isLoading: action.payload

            })

        }

        else if(action.type == "Error"){



           

           



            return({



                ...state,

                isError: action.payload

            })

        }

        else if(action.type== "Delete_user"){



            const filterData  = state?.userData.filter((item) => {



                return item.id != action.payload

            })



            console.log(filterData);

           



            return({



                ...state,

                userData: filterData

            })

        }



        if(action.type == "Editing"){

       



        //  const findData = state?.userData.find((item) => {



        //     return item.id == action.payload

        //  })



         return({



            ...state ,

            isEditing: action.payload

         })





        }



        if(action.type == "update_edit"){



            const newdata = state.userData.map((item) => {



                if(item.id == action.payload.id){



                    return({



                        ...item,

                        id: action.payload.id,

                        name:action.payload.name,

                        email:action.payload.email

                    })

                }

                return item ;

            })



            return({



                ...state,

                userData: newdata

            })

        }

        return (state);



    }



    const [state , dispatch] = useReducer(reducer , initialObj);



    const fecth_users  = async (url) => {



        dispatch({ type: "Loading" , payload: true})

        dispatch({ type: "Error" , payload: { status: false , msg:""}})



       try {



        const req = await fetch(url);

        const resp = await req.json();

        dispatch({

            type: "Fetch_Data",

            payload: resp

        })

        dispatch({ type: "Loading" , payload: false});

        dispatch({ type: "Error" , payload: { status: false , msg:""}});



        if(req.status == 404){



            throw new Error("data not found")

        }

       

       } catch (error) {

       



        dispatch({ type: "Loading" , payload: false});

        dispatch({ type: "Error" , payload: { status: true , msg: error.message || "something went wrong"}});



       

       }

       

    }



    useEffect(() => {



        fecth_users(url);

   

       

    },[])





    const handleDelete = (id) => {



        dispatch({

            type:"Delete_user",

            payload:id

        })

    }



    const updateData = (e,id, email ,name) => {

        e.preventDefault();



        dispatch({



            type:"update_edit",

            payload : {id ,name , email}

        })

        dispatch({

            type:"Editing",

            payload: {id :"" , name:""  , email:" " ,status:false}

        })

    }



   

    return(<>

   

    <h1>Testing useReducer</h1>

    {state?.isEditing?.status && <FormContainer comingTitle={state?.isEditing.name} id={state?.isEditing.id} comingEmail={state?.isEditing.email}  updateData={updateData}/> }

    <hr />

    {state?.isLoading && !state?.isError?.status && <h3 style={{color:"green"}}>Loading......!</h3>}

    {!state?.isLoading && state?.isError?.status && <h3 style={{color:"red"}}>{state?.isError?.msg}</h3>}

    { !state?.isLoading &&  !state?.isError?.status &&

        <ul>

        {

            state?.userData.map((item) => {



                const {id , name , email} = item;



                return(<li key={id} style={{background:"lightblue" , marginBottom:"10px"}}>

                    <div>{name}</div>

                    <div>{email}</div>

                    <button onClick={() => { handleDelete(id)}}>delete</button>

                    <button onClick={() => {  dispatch({ type:"Editing", payload: {id , email , name, status:true}}) } }>edit</button>

               

                </li>)

            })

        }

    </ul>

    }

    </>)

}





function FormContainer({id , comingTitle , comingEmail , updateData}){



    console.log(id);

   



    const [title , setTitle] = useState(comingTitle || "");

    const [email, setEmail] = useState(comingEmail || "");



    return(<>

   

    <form>

        <input type="text" name="title" id="title" value={title} onChange={(e) => { setTitle(e.target.value)}} />

        <input type="email" name="email" id="email" value={email} onChange={(e) => { setEmail(e.target.value)}} />

        <button onClick={(e) => { updateData(e, id, email , title)}}>edit</button>

    </form>

    </>)

}



export default EXuseReducer;