import { createSlice } from "@reduxjs/toolkit"


const initialState = {



    todos: [],

    editing:{

        status : false ,

        id: ""

    }

}



export const TodoSlice = createSlice({



    name:"todos",

    initialState,

    reducers:{



        Add_Todos : (state , action) => {

       

            state = state.todos.push(action.payload)

        },

        Delete_Todos : (state, action) => {



            console.log(action.payload);

           

                       

            state.todos = state.todos.filter((item) => {



                return item.id != action.payload

            })

           

        },

        Edit_status: (state , action) => {



            // console.log(action.payload);

           



            state.editing =action.payload

        },

        Edit_add : (state , action) => {

           



            state.todos = state.todos.map((item) => {



                if(item.id == action.payload.id){



                    return ({



                        id:action.payload.id,

                        task: action.payload.task

                    })

                }

                else{



                    return item



                }



            })

           

        }





    }

})





export const {Add_Todos , Delete_Todos , Edit_status , Edit_add }  = TodoSlice.actions;



export default TodoSlice.reducer



