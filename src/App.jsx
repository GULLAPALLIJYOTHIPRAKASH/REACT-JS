import React from 'react';

import { Routes ,Route } from 'react-router-dom';

import './App.css';

import About from './Learning/Components/About';

import LazyAbout from './Learning/Components/LazyAbout';

import Contact from './Learning/Components/Contact';

import Home from './Learning/Components/Home';

import Navbar from './Learning/Components/Navbar';

import Success from './Learning/Components/Success';

import NotFound from './Learning/Components/NotFound';

import Projects from './Learning/Components/Projects';

import FutureProject from './Learning/Components/FutureProject';

import NewProject from './Learning/Components/NewProject';

import Users from './Learning/Components/Users';

import UserDetail from './Learning/Components/UserDetail';

import Login from './Learning/Components/Login';

import { AuthProvider } from './Learning/Components/useAuth';

import Logout from './Learning/Components/Logout';

import PrivateRoute from './Learning/Components/PrivateRoute';

import ClickComponent from './Learning/Hooks/HOC/ClickComponent';

import MouseComponent from './Learning/Hooks/HOC/MouseComponent';
import Main_Redux from './Learning/Redux/Main_Redux';
import { Provider } from 'react-redux';
import { store , configure_persist_store , persistor } from './Learning/Redux/store';
import { PersistGate } from 'redux-persist/integration/react';

// import PCustomHook from './Learning/Hooks/CustomHook/PCustomHook.jsx';

// import PuseCallback from './Learning/Hooks/useCallback/PuseCallback.jsx';

// import ParentComponent from './Learning/Hooks/UseContext/ParentComponent.jsx';

// import PUseMemo from './Learning/Hooks/UseMemo/PUseMemo.jsx';

// import EXuseReducer from './Learning/Hooks/UseReducer/EXuseReducer.jsx';

// import PUseReducer from './Learning/Hooks/UseReducer/PUseReducer.jsx';

// import PuseRef from './Learning/Hooks/useRef/PUseRef.jsx';

// import PUseContext from './Learning/Hooks/UseContext/PUseContext.jsx';

// import Ex_useEffect from './Learning/Hooks/UseEffect/Ex_useEffect.jsx';

// import Fectching_API from './Learning/Hooks/UseEffect/Fectching_API.jsx';

// import EventComponent from './Learning/EventHandling/EventComponent';

// import PUseEffect from './Learning/Hooks/UseEffect/PUseEffect';

// import ExUseState from './Learning/Hooks/UseState/ExUseState';

// import FormUseState from './Learning/Hooks/UseState/FormUseState';

// import PUseState from './Learning/Hooks/UseState/PUseState';

// import TodoUseState from './Learning/Hooks/UseState/TodoUseState';

// import PJSX from './Learning/JSX/PJSX';

// import CSSComponent from './Learning/NestedComponent/CSSComponent';

// import ExComponent from './Learning/NestedComponent/ExComponent';

// import OneComponent from './Learning/NestedComponent/OneComponent';

// import PropsComponent from './Learning/Props/PropsComponent';

function App(){



  // const Lazy_About = React.lazy(() => import('./Learning/Components/LazyAbout') );



  return (<>

  {/* <PJSX/> */}

  {/* <OneComponent /> */}

  {/* <ExComponent/> */}

  {/* <CSSComponent/> */}

  {/* <PropsComponent/> */}

  {/* <EventComponent/> */}

  {/* <PUseState/> */}

  {/* <ExUseState/> */}

  {/* <FormUseState/> */}

  {/* <TodoUseState/> */}

  {/* <PUseEffect/> */}

  {/* <Fectching_API/> */}

  {/* <Ex_useEffect/> */}

  {/* <PUseContext/> */}

  {/* <ParentComponent/> */}

  {/* <PUseReducer/> */}

  {/* <EXuseReducer/> */}

  {/* <PuseRef/> */}

  {/* <PUseMemo/> */}

  {/* <PuseCallback/> */}

  {/* <PCustomHook/> */}
{/* 
  <AuthProvider>

  <div className="app">

  <Navbar/>

  <Routes>

    <Route path='/' element={<Home/>}/>

    {/* <Route path='/about' element={<About/>} /> */}

    {/* <Route path='/contact' element={<Contact />} />

    <Route path='/success' element={<Success/>}/>

    <Route path='/users' element={<PrivateRoute>

                                  <Users/>

                                  </PrivateRoute>}

      />

    <Route path='/users/:userid' element={<UserDetail/>} />

    <Route path='/about' element={<React.Suspense fallback="Loading....!"><Lazy_About/></React.Suspense>} />

    <Route path='/login' element={<Login/>} />

    <Route path='/logout' element={<Logout/>} /> */}





      {/* Nested Route  start*/}

      {/* <Route path='/projects' element={<Projects/>}>

        <Route index element={<NewProject/>} />

        <Route path='future' element={<FutureProject/>}/>

        <Route path='new' element={<NewProject/>} />

      </Route> */}

      {/* Nested Route end */}



    {/* <Route path='*' element={<NotFound/>} />

  </Routes>

  </div>

  </AuthProvider> */}

  {/* <ClickComponent  id={"10020B"}/>

  <MouseComponent  id={"10020A"}/> */}

  
  {/* Redux */}
  <Provider store={configure_persist_store}>
    <PersistGate loading={null} persistor={persistor}>
    <Main_Redux/>

    </PersistGate>

  </Provider>
  </>)

}



export default App;