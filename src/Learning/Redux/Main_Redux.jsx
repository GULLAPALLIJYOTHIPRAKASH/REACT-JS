import { useDispatch, useSelector } from "react-redux";

import Counter from "./Counter";

import { useState } from "react";

import { Add_Todos, Delete_Todos, Edit_add, Edit_status } from "./TodoSlice";



function Main_Redux(){



    const data = useSelector((state) => state.todos);

    const dispatch  = useDispatch();

    const [task , setInput] = useState("");







    const handleSubmit = (e) =>{



        e.preventDefault();



        if(!data.editing?.status) {



            const todo = {



                task , id:new Date().getTime().toString()

            }



            dispatch(Add_Todos(todo))



            setInput("")

        }

        else if(data.editing?.status){





            dispatch(Edit_add({id : data.editing.id , task}));

            dispatch(Edit_status({id:"" , status : false}));

            setInput("");

        }

    }



    console.log(data);

   



    const handleDelete = (e ,id) => {



       



        dispatch(Delete_Todos(id))

    }



    const handleEditStatus = (e , id) => {



       



        const item = data.todos.find((item) => {



            return item.id == id

        })



        const status = {



          id  , status :true

        }



        dispatch(Edit_status(status))



        setInput(item.task);



       

    }





   



    return (<>

    <h1>Redux</h1>

    {/* <Counter/> */}



    <form onSubmit={handleSubmit}>

    <input type="text" placeholder="Please Enter Text" value={task} onChange={(e) => setInput(e.target.value)} />

    <button>submit</button>

    </form>

    <ul>

    {

        data?.todos?.length > 0 &&



        data?.todos?.map((item) => {



            const {id , task} = item



            return (<li key={id} >{task }  

            <button onClick={(e) => handleDelete(e,id)}> delete</button>

            <br />

            <button onClick={(e) => handleEditStatus(e,id)}> edit</button>

            </li>)

        })





    }

    </ul>



   

   

    </>)

}



export  default Main_Redux;