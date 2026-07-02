import React, { useContext } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import { StoreContext } from './Context/StoreContext'

const App = () => {
   const { menu_customer_group } = useContext(StoreContext);

  return (
    <div className="app">
      <Navbar />

      {
        menu_customer_group !== "" ? <Home /> : <></>
      }

      {/* <Routes>
        <Route path="/dishWasher" element={<Home />} /> 

      </Routes> */}


    </div>
  )
}

export default App
