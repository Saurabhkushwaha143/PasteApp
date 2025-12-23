import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-2 place-content-center p-4 bg-gray-200 mb-4 border-md rounded-md'>
      <NavLink to="/">Home</NavLink> |{' '}
      <NavLink to="/pastes">Pastes</NavLink>
    </div>
  )
}

export default Navbar
