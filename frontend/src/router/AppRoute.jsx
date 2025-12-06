import React from 'react'
import {BrowserRouter ,Navigate,Route, Routes} from 'react-router-dom'
import Cookies from "js-cookie"
import Home from '../general/Home'
import UserRegister from '../pages/auth/UserRegister'
import UserProfile from '../pages/user/UserProfile'
import UserLogin from '../pages/auth/UserLogin'
import Feed from '../pages/user/Feed'

const AppRoute = () => {
    const Protected = ({children})=>{
        const isUser = Cookies.get('token')
        if (!isUser) return <Navigate to="/user/login" replace />
        return children
    }
  return (
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<UserRegister/>}/>
            <Route path='/user/login' element={<UserLogin/>}/>
            <Route path='/user/profile' element={<Protected><UserProfile/></Protected>}/>
            <Route path='/user/feed' element={<Feed/>}/>
        </Routes>
      </BrowserRouter>
  )
}

export default AppRoute
