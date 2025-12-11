import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// import Homee from './Homee.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Navbar from './Navbar.jsx'
import Home from './Components/Home.jsx'
import About from './Components/About.jsx'
import Services from './Components/Services.jsx'
import Redirect from './Redirect.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
        {/* <Homee />      */}
        {/* <Navbar /> */}
       <Redirect />
  </StrictMode>,
)
