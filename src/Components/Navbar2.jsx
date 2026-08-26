import React from 'react'
import { useNavigate } from 'react-router-dom'


const Navbar2 = () => {
  let navigate  = useNavigate()
  return (
    <div className='bg-cyan-700'>
      <button onClick={()=>{
        navigate('/')
      }} className='bg-amber-500 py-3 text-white px-5 m-4 rounded active:scale-95  cursor-pointer'>
        Return to home
      </button>
      <button onClick={()=>{
        navigate(-1)
      }} className='bg-amber-500 py-3 text-white px-5 m-4 rounded active:scale-95 cursor-pointer'>Back</button>
      <button onClick={()=>{
        navigate(+1)
      }} className='bg-amber-500 py-3 text-white px-5 m-4 rounded active:scale-95 cursor-pointer'>Next</button>
    </div>
  )
}

export default Navbar2
