import React, { useContext, useState } from "react";
 
export const AuthContext = React.createContext();
 
export const AuthProvider = ({children}) => {
 
    const [username , setUsername] = useState(null)
 
    const login  = (username) => {
 
        setUsername(username)
    }
 
    const logout = () => {
 
        setUsername(null)
    }
 
    return(<AuthContext.Provider value={{username , login , logout}} >{children}</AuthContext.Provider>)
}
 
 
 
export const useAuth = () => {
 
    return useContext(AuthContext);
}
 
 