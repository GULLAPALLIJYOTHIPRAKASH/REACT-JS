import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// import { UserContextProvider } from './Learning/Hooks/UseContext/userContext.jsx'
import {BrowserRouter} from "react-router-dom"
 
createRoot(document.getElementById('root')).render(
 
    <BrowserRouter>
        <App/>
    </BrowserRouter>
)