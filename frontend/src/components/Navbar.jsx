import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { useContext } from 'react';

const Navbar = () => {

  const navigate = useNavigate();
   
   const {token,setToken,userData} = useContext(AppContext)

  const [showMenu, setShowMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const logout = () => {
    setToken(false)
    localStorage.removeItem('token')
  }

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className={`flex items-center justify-between text-sum  py-4 mb-5 border-b  border-b-gray-400   bg-white transition-all duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
      <img onClick={() => navigate('/')} src={assets.logo} alt="" height="10%" width="5%" />

      {/* Scrollable Nav with Active Tab Effect */}
      <ul className="flex items-start gap-5 font-medium overflow-x-auto whitespace-nowrap scroll-smooth md:flex no-scrollbar">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `py-2 px-4 transition-all duration-300 ${isActive ? 'bg-darkgreen text-white rounded-md' : 'hover:text-darkgreen'}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/doctors"
          className={({ isActive }) =>
            `py-2 px-4 transition-all duration-300 ${isActive ? 'bg-darkgreen text-white rounded-md' : 'hover:text-darkgreen'}`
          }
        >
          All Doctors
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `py-2 px-4 transition-all duration-300 ${isActive ? 'bg-darkgreen text-white rounded-md' : 'hover:text-darkgreen'}`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `py-2 px-4 transition-all duration-300 ${isActive ? 'bg-darkgreen text-white rounded-md' : 'hover:text-darkgreen'}`
          }
        >
          Contact
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {
          token && userData
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-8 rounded-full' src={userData.image} alt="" />
              <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-14 text=base font-medium text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                  <p onClick={() => navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                  <p onClick={() => navigate('my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                  <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
                </div>
              </div>
            </div>
            : <button onClick={() => navigate('/login')} className='bg-darkgreen text-white px-8 py-3 rounded-full hover:bg-gray-600 transition duration-300 font-light hidden md:block'>Create account</button>
        }
        
      </div>
    </div>
  )
}

export default Navbar

