import React from 'react'
import {Link,Outlet} from 'react-router-dom'

const Product = () => {
  return (
    <div >
      <div className='text-white flex gap-10 items-center justify-center mt-4 font-semibold'>
        <Link to='/product/men'>Men</Link>
        <Link to='/product/women'>Women</Link>
        <Link to='/product/kids'>Kids</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Product
