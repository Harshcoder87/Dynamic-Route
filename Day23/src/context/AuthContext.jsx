import { createContext, useState } from "react";


export let Auth = createContext()

export let AuthProvider = ({ children }) => {




    const [registeredUsers, setRegisteredUsers] = useState(
        JSON.parse(localStorage.getItem("registeredUsers")) || [])   //we are initializing the registeredUsers state with the value from localStorage, if it exists. If there is no value in localStorage, we initialize it as an empty array. This way, we can persist the registered users across page reloads and sessions.
           
    const [loggedInUsers, setLoggedInUsers] = useState(null)

   

    return <Auth.Provider value=   {{
            registeredUsers,
            setRegisteredUsers,
            loggedInUsers,
            setLoggedInUsers
        }}> {children}   </Auth.Provider>
};