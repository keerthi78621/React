import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Services from './Components/Services'
import Navbar from './Navbar'

function Redirect() {
  return (
   <>
   <BrowserRouter>
   <Navbar />
   <h1>Welcome to React Router Dom</h1>
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/service' element={<Services />} />
    </Routes>
    <h1>this isw footer content</h1>
   </BrowserRouter>
   </>
  )
}

export default Redirect