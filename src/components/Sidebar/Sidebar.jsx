import React, { useContext, useEffect } from 'react'
import './Sidebar.css'
import { StoreContext } from '../../Context/StoreContext';
import { BiSend } from "react-icons/bi";

const Sidebar = () => {
    const { isLoading, menuCustomer, customer,setSelectCustomer } = useContext(StoreContext);

    useEffect(() => {
      console.log(customer);
              
   },[])

    return (
        <div className='sidebar'>
            {
                customer.filter(c => c.customer_group === menuCustomer).map((item, index) => {
                    return (
                        <div key={index} className='sidebar-item' onClick={()=>setSelectCustomer(item.customer_name)}>
                            <BiSend className='icon-side-bar'/>
                            <div className='sidebar-item-name'>{item.customer_name}</div>
                        </div>
                    )
                })
            }
            

        </div>
    )
}

export default Sidebar
