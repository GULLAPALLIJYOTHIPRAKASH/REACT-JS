import React ,{ Children } from "react";
 
 
const initialobj = {
    fname: "emma watson",
    job:"IT",
    loc:"US"
}
export const UserContext  = React.createContext();
 
export const UserContextProvider = ({children}) => {
 
    // return(<UserContext.Provider value={"React JS"}>{children}</UserContext.Provider>)
    return(<UserContext.Provider value={initialobj}>{children}</UserContext.Provider>)
}