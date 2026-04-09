import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className='h-screen p-10'>
        <h1 className='text-2xl font-bold'>Authentication</h1>
        <Outlet />
    </div>
  )
}

export default AuthLayout