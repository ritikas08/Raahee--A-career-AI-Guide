import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/download (2).jpeg'


const Navbar = () => {
  return (
    
<header className="fixed top-0 z-50 w-full bg-cyan-950">
  < nav className=" flex flex-row justify-between items-center p-4">
  <div className="flex flex-row text-2xl gap-3 items-center space-x-2">
<img src={logo} className="size-18 rounded-full" alt="Raahee Logo" />
              <span className="text-3xl font-bold text-cyan-400 ">Raahee</span>
              </div>
         
          <div className="">
              <ul className="flex flex-row space-x-8">
                  <li>
                      <NavLink to="/" className="text-cyan-500 hover:text-cyan-700" aria-current="page">Home</NavLink>
                  </li>
                  <li>
                      <NavLink to="/login" className="text-cyan-500 hover:text-cyan-700   ">Login</NavLink>
                  </li>
                  <li>
                      <NavLink to="/interests" className="text-cyan-500 hover:text-cyan-700">Interests</NavLink>
                  </li>
                  <li>
                      <NavLink to="/roadmap" className="text-cyan-500 hover:text-cyan-700">Roadmap</NavLink>
                  </li>
              </ul>
          </div>
  </nav>

</header>

  )
}

export default Navbar
