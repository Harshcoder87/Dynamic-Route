import React from 'react'
import { NavLink } from 'react-router-dom'




const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-200'>
        <h1>This is Logo</h1>
        <div>
             <NavLink to =  "/">Home </NavLink>
             <NavLink to =  {`/about/${Math.floor(Math.random() * 10)}`} >About </NavLink>
           
              <NavLink to =  "/contact">Contact </NavLink>
        </div>

        <button>Logout</button>
    </div>
  )
}

export default Navbar