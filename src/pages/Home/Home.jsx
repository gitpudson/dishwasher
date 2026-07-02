import React, { useContext } from 'react'
import './Home.css'
import { StoreContext } from '../../Context/StoreContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import Content from '../../components/Content/Content';

const Home = () => {
    const { menuCustomer,selectCustomer } = useContext(StoreContext);


  return (
    <div className="home">
      <div className="menu-side-bar">
        {
          menuCustomer !== "" ? <Sidebar /> : <></>
        }
      </div>
      <div className="menu-content">
        {
          selectCustomer !== "" ? <Content /> : <></>
        }
      </div>
    </div>
  )
}

export default Home
