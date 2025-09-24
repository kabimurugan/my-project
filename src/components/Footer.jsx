import React from 'react'
import {
    FaInstagram,
    FaTwitter,
    FaFacebook
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-gray-900 p-4 flex flex-col justify-center items-center text-white'>
        <p>@ All copyrights are reserved.</p>
        <div className='flex gap-5 p-4'>
            <a className='flex items-center gap-2 hover:text-blue-500' href="#"> <FaInstagram /> Instagram</a>
            <a className='flex items-center gap-2 hover:text-blue-500' href="#"> <FaTwitter /> Twitter</a>
            <a className='flex items-center gap-2 hover:text-blue-500' href="#"> <FaFacebook /> FaceBook</a>
        </div>
    </footer>
  )
}

export default Footer