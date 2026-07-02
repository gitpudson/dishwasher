import { createContext, useEffect, useState } from "react";
import axios from 'axios';

export const StoreContext = createContext();

const StoreContextProvider = (props) => {

    const url_api_backend = "https://script.google.com/macros/s/AKfycbyHsYdEpFtYJ3PZ7XUzNZnemdOnfWcUFh6fIswM_Yf-uCVHfC_vio3gQQ9mQXPwgyGhzw/exec";

    const [isLoading,setIsLoading] = useState(true);
    const [customerGroup,setCustomerGroup] = useState([]);  //เมนูกลุ่มลูกค้า
    const [customer,setCustomer] = useState([]);  //เมนู Side bar กลุ่มลูกค้า
    const [deviceList,setDeviceList] = useState([]);

    const [menuCustomer, setMenuCustomer] = useState("");
    const [selectCustomer, setSelectCustomer] = useState("");

    /*
    const fetProvince = async () => {
        const post = {
            function: 'getProvince',
            payload: {

            }
        }

        setIsLoading(true)
        const response = await axios.post(`${url_api_backend}`, post,
            {
                headers: {
                    'Content-Type': 'text/plain',
                },
                mode: "no-cors"
            }
        )

        if (response.data.success) {
            // setDataBuilding(response.data.data);
            setProvinceList(response.data.data);
            setIsLoading(false)
            console.log(response.data.data);
        }

    }
    */

    const fetCustomerGroup = async () => {
        const post = {
            function: 'getCustomerGroup',
            payload: {

            }
        }

        setIsLoading(true)
        const response = await axios.post(`${url_api_backend}`, post,
            {
                headers: {
                    'Content-Type': 'text/plain',
                },
                mode: "no-cors"
            }
        )

        if (response.data.success) {
            // setDataBuilding(response.data.data);
            setCustomerGroup(response.data.data);
            setIsLoading(false)
            // console.log(response.data.data);
        }

    }

    const fetCustomer = async () => {
        const post = {
            function: 'getCustomer',
            payload: {

            }
        }

        // setIsLoading(true)
        const response = await axios.post(`${url_api_backend}`, post,
            {
                headers: {
                    'Content-Type': 'text/plain',
                },
                mode: "no-cors"
            }
        )

        if (response.data.success) {
            // setDataBuilding(response.data.data);
            setCustomer(response.data.data);
            // setIsLoading(false)
            // console.log(response.data.data);
        }

    }

    const fetDevice = async () => {
        const post = {
            function: 'getDevice',
            payload: {

            }
        }

        // setIsLoading(true)
        const response = await axios.post(`${url_api_backend}`, post,
            {
                headers: {
                    'Content-Type': 'text/plain',
                },
                mode: "no-cors"
            }
        )

        if (response.data.success) {
            setDeviceList(response.data.data);
            // setIsLoading(false)
            // console.log(response.data.data);
        }

    }


    useEffect(() => {
        fetCustomerGroup();  
        // fetCustomer();
       
    },[])

    useEffect(() => {
        const intervalId = setInterval(() => {
            fetCustomer();
          fetDevice(); // Call the function to fetch data
        }, 3000); // Update every 1 second

        return () => clearInterval(intervalId); // Cleanup on unmount
      }, []);

    const contextValue = {
        url_api_backend,
        isLoading,
        setCustomerGroup,
        customerGroup,
        setMenuCustomer,
        menuCustomer,
        setCustomer,
        customer,
        setSelectCustomer,
        selectCustomer,
        deviceList
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );

}

export default StoreContextProvider;
