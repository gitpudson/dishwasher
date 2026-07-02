import React, { useContext,useEffect } from 'react'
import './Content.css'
import { StoreContext } from '../../Context/StoreContext';
import { BiStar } from "react-icons/bi";

const Content = () => {
    const { isLoading, deviceList, selectCustomer } = useContext(StoreContext);

    useEffect(() => {
        // console.log(customer);

    }, [])

    return (
        <div className='content'>
            {
                deviceList.filter(d => d.branch_name === selectCustomer).map((item, index) => {
                    return (
                        
                        <div key={index} className='content-item' >
                            <BiStar className='icon-content' />
                            <div className='sidebar-item-name'>{item.machine_number}</div>
                            <div className='sidebar-item-name'>{item.device_desc}</div>
                            <div className='sidebar-item-name'>{item.status}</div>
                        </div>
                       
                    )
                })
            }
        </div>
    )
}

export default Content
