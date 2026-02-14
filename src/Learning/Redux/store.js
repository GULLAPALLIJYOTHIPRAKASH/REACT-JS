 
import {combineReducers, configureStore} from "@reduxjs/toolkit";
import CounterReducer from "./CounterSlice";
import TodosReducer from "./TodoSlice"
import persistReducer from "redux-persist/es/persistReducer";
import storage from 'redux-persist/lib/storage'
import persistStore from "redux-persist/es/persistStore";
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist";
 
// export const store = configureStore({
 
//     reducer : {
 
//         counter: CounterReducer,
//         todos : TodosReducer,
 
//     }
// })

export const store = combineReducers({
 
        counter: CounterReducer,
        todos : TodosReducer,
 

})



// redux persist

const persistConfig = {

    key:"root",
    storage
}


const persistedReducer  = persistReducer(persistConfig , store );

const configure_persist_store = configureStore({

    reducer: persistedReducer,
    middleware : (getDefaultMiddleware) => {

        return(
            getDefaultMiddleware({

                serializableCheck: {

                    ignoreActions : [REHYDRATE , PERSIST , PAUSE , FLUSH , PURGE , REGISTER]
                }
            })
        )
    }
}) 

const persistor = persistStore(configure_persist_store);

export {configure_persist_store , persistor}