import React from 'react'
import {Link} from 'react-router-dom'


const Navbar = () => {
  return (
    <div className=' h-20px bg-cyan-900 flex justify-between px-15 py-5 '>
      <h1 className='text-2xl text-white font-bold'>Chetan Tomar</h1>
      <div className='link'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/cources'>Cources</Link>
        <Link to='/product'>Product</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
  )
}

export default Navbar
