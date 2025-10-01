import React from 'react'
import { useAuthContext } from '../Context/Index'
import { Navigate } from 'react-router-dom'

const PrivetRoute = ({Component}) => {

    const {isAuth} = useAuthContext()

    if (!isAuth) { return <Navigate to={'/Auth/login'} /> }

  return (
    <>
    <Component />
    </>
  )
}

export default PrivetRoute