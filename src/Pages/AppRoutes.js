import React from 'react'
import Frontend from './Frontend/Index'
import { Navigate, Route, Routes } from 'react-router-dom'
import AuthRoutes from '../Auth/AuthRoutes'
import { useAuthContext } from '../Context/Index'
import Dashboard from './Frontend/Dashboard/Index'
import PrivetRoute from '../PrivetRoute/Index'

const AppRoutes = () => {
  const {isAuth} = useAuthContext()
  return (
    <>
    <Routes>
        <Route path='/*' element={<Frontend />}/>
        <Route path='/auth/*' element={isAuth ? <Navigate to={'/'} /> : <AuthRoutes />}/>
        <Route path='/dashboard/*' element={<PrivetRoute Component={Dashboard} />} />
    </Routes>
    </>
  )
}

export default AppRoutes