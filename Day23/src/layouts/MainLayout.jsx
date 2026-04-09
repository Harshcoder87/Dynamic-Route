import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {

  console.log("MainLayout rendered"); 
  return (
    <div className='h-screen'>
     <Navbar/>
     <Outlet/> {/* this is where the child routes will be rendered */}
    </div>
  )
}

export default MainLayout