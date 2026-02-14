import { useState } from "react";



function TodoUseState(){



    const [message , setMessage ] = useState({  text:""});

    const [todos , setTodos] = useState([]);

    const [editing, setEditing] = useState({

        id:"",

        isEditing: false

    })



    const handleMessage = (e) => {



        setMessage({

            text: e.target.value

        })



    }



    const handleSubmit = (e) => {



        e.preventDefault();

       

        if(editing.isEditing){



            const data = todos.map((item) => {



                if(item.id == editing.id){



                    return ({



                        id:editing.id,

                        task: message.text



                    })

                }



                return item;

            })



            setTodos(data);

            setEditing({



                id:"",

                isEditing:false

            })



        }

        else{



            const todo = {

                id: new Date().getTime().toString(),

                task:message.text

            }

            setTodos([...todos  , todo]);

        }

        setMessage({id:"" ,text:""});

       



    }



    const handleDelete = (id) => {



        const filterData = todos.filter((item) => {



            return item.id != id ;

        });



        setTodos(filterData);

       

    }



    const handleEditing = (id) => {

   

        console.log(id);

       

        setEditing({



            ...editing,

            id:id,

            isEditing: true

        })



        const editing_item = todos.find((item) => {

           

            return (item.id === id);

         

        })



        setMessage({

            ...message,

            id:editing_item.id,

            text: editing_item.task

        })

       



       





       



    }



    return (<>



    <h1>example</h1>

    <form style={{textAlign:"center"}}>

        <input type="text" name="message" id="message" value={message.text} onChange={handleMessage} />

       {

            editing.isEditing ?

            <button type="submit"  onClick={handleSubmit}>edit</button>

            :

            <button type="submit" onClick={handleSubmit}>add</button>

       }

    </form>

    <hr />

    {

        todos.length == 0 && <b>No todos available.</b>

    }

   <ul>

   {

        todos.map((item) => {

            const {id, task} = item



            return(<li key={id}>

                <span>{task} </span>

                <button onClick={() => { handleDelete(id)}}>delete</button>

                <button onClick={() => { handleEditing(id)}}>edit</button>



            </li>)

        })

    }

   </ul>

    </>)

}



export default TodoUseState;