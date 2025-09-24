import React from 'react'

const Hero = () => {
  return (
    <section className='bg-gray-200 py-16 text-center flex flex-col justify-center items-center gap-3'>
        <img className='rounded-lg shadow-lg' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPCNlr114udk91XPvvOGBfmKH-vKDZjdnyqg&s" alt="Hero_Img" />
        <h1 className='text-3xl font-bold'>Build Amazing UIs with React & Vite</h1>
        <p className='text-gray-600'>Fast and lightweight modern frontend development</p>
        <button className='bg-blue-500 py-2 px-6 rounded-lg text-white hover:bg-blue-600 transition'>Get Started</button>
    </section>
  )
}

export default Hero