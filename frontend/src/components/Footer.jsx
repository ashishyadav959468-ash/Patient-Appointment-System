import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10 mx-4'> {/* add mx-4 for small screens */}
      <div className='flex flex-col sm:grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10 sm:gap-14 my-10 mt-20 sm:mt-40 text-sm'>
        
        {/*----------Left Section-------------*/}
        <div className='mb-5'>
          <img src={assets.logo} alt="" className="h-10 w-auto mb-3" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6 text-justify sm:text-left'>
            HealthSlot makes booking doctor appointments simple, secure, and stress-free. 
            Connect with trusted healthcare professionals, choose your preferred time, and manage your visits — 
            all in one place. Your health, our priority.
          </p>
        </div>

        {/*----------Center Section-------------*/}
        <div>
          <p className='text-lg font-medium mb-4'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="hover:text-black cursor-pointer">Contact Us</li>
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/*----------Right Section-------------*/}
        <div>
          <p className='text-lg font-medium mb-4'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className="hover:text-black cursor-pointer">+1-212-456-7890</li>
            <li className="hover:text-black cursor-pointer break-words">AshishYadav@gmail.com</li>
          </ul>
        </div>
      </div>

      {/*------------Copyright Text---------*/}
      <div>
        <hr className="my-2" />
        <p className='py-5 text-xs sm:text-sm text-center text-gray-600'>
          Copyright 2025@ HealthSlot All Right Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer

