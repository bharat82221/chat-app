import { Toaster } from "react-hot-toast";
import {useQuery} from "@tanstack/react-query"
import {axiosinstance} from './lib/axios.js';
import { Routes ,Route, Navigate } from "react-router-dom";
import axios from "axios";
import Home from './pages/Home.jsx'
import Login from './pages/login.jsx'
import SignUp from './pages/SignUp.jsx'
import Onboarding from "./pages/Onboarding.jsx";
import Notifications from "./pages/Notifications.jsx";
import Users from "./pages/Users.jsx";
import { AuthUserInfo } from "./hooks/useAuthUser.js";
import { useEffect } from "react";
import ChatPage from "./pages/ChatPage.jsx";
import Loadingbar from './components/Loading.jsx'


const App =  ()=>{
  const {AuthUser,isLoading} = AuthUserInfo();

  const authUser = AuthUser;
  const onboarded = AuthUser?.isonboarded;

  if(isLoading) return <Loadingbar />

  return(
    <>
       <Routes>
          <Route path='/' element={authUser ? onboarded ? <Home />:<Onboarding />:<Navigate to ='/login' />} />
          <Route path='/signup' element={!authUser ? <SignUp />: onboarded?<Navigate to ='/' />:<Navigate to='/onboarding' />} />
          <Route path='/login' element={!authUser ? <Login />:onboarded?<Navigate to ='/' />:<Navigate to='/onboarding' />} />
          <Route path="/onboarding" element={!authUser?<Navigate to='/login' />:onboarded?<Navigate to='/'/>:<Onboarding />} />
          <Route path='/notifications' element={authUser ? onboarded ? <Notifications />:<Onboarding />:<Navigate to ='/login' />} />
          <Route path='/users' element={authUser ? onboarded ? <Users />:<Onboarding />:<Navigate to ='/login' />} />
          <Route path='/chats/:id' element={authUser ? onboarded ? <ChatPage />:<Onboarding />:<Navigate to ='/login' />} />
       </Routes>
       <Toaster />
    </>
  )
}

export default App;