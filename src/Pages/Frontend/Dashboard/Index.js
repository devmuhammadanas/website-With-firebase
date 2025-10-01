import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AddTeam from './AddTeam/AddTeam'
import AddProjects from './AddProjects/AddProjects'
import DashboardPage from './DashboardPage/Index'
import AddBlogPosts from './AddBlogPosts/Index'

const Dashboard = () => {
  return (
    <>
    <Routes>
        <Route index element={<Navigate to={'/dashboard/dashboardPage'} />}/>
        <Route path='/dashboardPage' element={<DashboardPage />}/>
        <Route path='/addTeam' element={<AddTeam />}/>
        <Route path='/addProjects' element={<AddProjects />}/>
        <Route path='/addBlogPosts' element={<AddBlogPosts />}/>
    </Routes>
    </>
  )
}

export default Dashboard