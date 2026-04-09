import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { BrowserRouter, Routes, Route, createBrowserRouter, Navigate } from "react-router-dom";
import Home from '../pages/Home';
import About from '../pages/About';

import Contact from '../pages/Contact';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../components/Login';
import Register from '../components/Register';
import ProtectedDashboard from './ProtectedDashboard';



const AppRoutes = () => {

    let router = createBrowserRouter([
        {
            path: "/",
            element: <Navigate to="/auth" replace />
        },
         {
            path: "/dashboard",
            element: <ProtectedDashboard />,
            children: [
                {
                    path: "",
                    element: <MainLayout />,
                    children: [                   //this child is showing the nested routes of mainLayout
                        {
                            index: true,
                            element: <Home />,
                        },
                        {
                            path: "about/:id?", // The 'id' parameter is now optional
                            element: <About />
                        },
                        {
                            path: "contact",
                            element: <Contact />
                        }
                    ]
                }
            ]
        },
        {
            path: "/auth",
            element: <AuthLayout />,
            children: [
                {
                    index: true,
                    element: <Login />
                },
                {
                    path: "register",
                    element: <Register />
                }
            ]
        }
    ]);
  

    return <RouterProvider router={router} />
}

export default AppRoutes


//above object is a route we created