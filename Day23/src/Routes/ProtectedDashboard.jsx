import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { Auth } from '../context/AuthContext';
import { useContext } from 'react';

import { toast } from 'react-toastify';

const ProtectedDashboard = () => {
   
   let { loggedInUsers } = useContext(Auth);
   console.log("ProtectedDashboard rendered");
   console.log("Logged in user:", loggedInUsers);

     if (!loggedInUsers) {
      toast.error("You are not logged in. Please log in to access the dashboard.");
        return <Navigate to="/" />;  //redirecting to login page if user is not logged in
     }    
  return (
    <Outlet />  //if the condition is false then move to outlet
  )
}

export default ProtectedDashboard