import React, { useState } from 'react'
import { SquareMenu, X } from "lucide-react";

function Home() {
       
  const[isOpen, setIsOpen]=useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  
  return (        
  <nav>          
     <div className="w-full absolute top-0 left-0 z-20 py-6">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-white text-3xl font-bold">GD</span>
          <span className="text-white text-sm">GOPI<br />Development</span>
        </div>

        {/* Menu */}
        <div className="hidden md:flex gap-10 text-white">
          <a href="#" className="text-yellow-300">Home</a>
          <a href="Services">Services</a>
          <a href="AboutUs">About Us</a>
          <a href="ContactUs">Contacts</a>
          <a href="LogIn" className="border border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition">Login</a>
          <a href="SignUp" className="border border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition">Sign Up</a>
        </div>
    

   <div className='md:hidden'>
                    <button onClick={toggleMenu}>
                        {
                            isOpen ? <X /> : <SquareMenu />
                        }
                    </button>
                </div>

            </div>
        </div>


        {
            isOpen && (
                <div className='md:hidden bg-lightblue-100 px-4 pb-4 space-y-2 shadow-md'>
                    <a className='block' href="#">Home</a>
                    <a className='block' href="#">Services</a>
                    <a className='block' href="#">About Us</a>
                    <a className='block' href="#">Contacts</a>
                    <a className='block' href="#">Login</a>
                    <a className='block' href="#">Sign Up</a>
                </div>
             
            )
        }
  </nav>
  )
}

export default Home
