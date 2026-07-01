import React, { useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {


     const [menu, setMenu] = useState("");
  return (
    <>
    <div className="title">
        <Link to="/" onClick={()=>setMenu("")} >Smart Dishwasher</Link>
    </div>
    <div className="navbar">
      
    </div>
    
    </>
  )  
}

export default Navbar
