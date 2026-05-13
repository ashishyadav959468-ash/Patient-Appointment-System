import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
   <div>
    <div className='text-center text-2xl pt-10 text-gray-500'>
      <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
    </div>
    <div className='my-10 flex flex-col md:flex-row gap-12'>
      <img  className='w-full md:max-w-[360px]'src={assets.about_image} alt=""/>
    <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
    <p>Welcome To HealthSlot, we believe that quality healthcare should be accessible, convenient, and trustworthy. Our platform connects patients with experienced and verified doctors, making it easy to find the right specialist and book appointments hassle-free.</p>
    <p>We understand that life can be busy, and visiting a clinic shouldn’t be complicated. That’s why HealthSlot provides a simple, intuitive interface where you can browse doctors by specialty, check availability, and schedule appointments in just a few clicks.</p>
    <p>Our mission is to empower patients with choice and flexibility while supporting doctors with a seamless system to manage appointments efficiently. Trust, transparency, and care are at the heart of everything we do, ensuring that every visit—online or in-person—meets the highest standards of healthcare service.</p>
    <b className='text-gray-800'>Our Vision</b>
    <p>Our Vision At Healthslot Is To Create A Seamless Healthcare Experience For Every User. We Aim To Bridge The Gap Between Patients And Healthcare Providers, Making It Easier For You To Access The Care You Need. When You Need It.</p>
    </div>
    </div>
    <div className='text-xl my-4'>
      <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span> </p>
    </div>
    <div className='flex flex-col md:flex-row mb-20'>
      <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-darkgreen hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
        <b>EFFICIENCY:</b>
        <p>Streamlined Appointment Scheduling Thot Fits Intabur Buty Lifestyle.</p>
      </div>
      
      <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-darkgreen hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
        <b>CONVENIENCE:</b>
        <p>Access To A Network Of Trysted Healthcare Professionals in Your Area.</p>
      </div>
      
      <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-darkgreen hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
        <b>PERSONALIZATION:</b>
        <p>Tailored Recommendations And Reminders To Help You Stay On Top Of Your Health.</p>
      </div>
    
    </div>
   </div>
  )
}

export default About
