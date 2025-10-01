import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Header from '../../Components/Header/Index'
import Footer from '../../Components/Footer/Index'

import Home from './Home/Index'
import About from './About/Index'
import Contact from './Contact/Index'
import PageNotFound from './PageNotFount/PageNotFound'
import Project from './Project/Index'
import BlogPost from './Blog/BlogPost'

const Frontend = () => {
  return (
    <>
    <Header />
    <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/project' element={<Project/>}/>
        <Route path='/blog' element={<BlogPost/>}/>
        <Route path='*' element={<PageNotFound />}/>
    </Routes>
    <Footer />
    </>
  )
}

export default Frontend