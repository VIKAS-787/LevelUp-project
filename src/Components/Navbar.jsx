import { PhoneCall } from 'lucide-react'
import React from 'react'

function Navbar() {
  return (
    <nav className="bg-white p-4 rounded-md flex justify-between items-center border border-gray-200 shadow-md ">
      <span className="font-semibold text-2xl text-blue-600">Vikas sharma</span>
      <div className='flex '>
        <a href="#home" className="mx-2 text-gray-800 hover:text-blue-500">Home</a>
        <a href="#about" className="mx-2 text-gray-800 hover:text-blue-500">About</a>
        <a href="#services" className="mx-2 text-gray-800 hover:text-blue-500">Services</a>
        <a href="#contact" className="mx-2 text-gray-800 hover:text-blue-500">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar