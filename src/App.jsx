import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Product from './Pages/Product'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Cources from './Pages/Cources'
import CourceDetails from './Pages/CourceDetalis'
import NotFound from './Pages/NotFound'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Kids from './Pages/Kids'
import Navbar2 from './Components/Navbar2'

const App = () => {
  return (
    <div className='min-h-screen flex flex-col '>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/product' element={<Product/>}>
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
          <Route path='kids' element={<Kids/>}/>
        </Route>
        <Route path='/cources' element={<Cources/>}/>
        <Route path='/cources/:courceId' element={<CourceDetails/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      <div className='mt-auto'> 
        <Footer/>
      </div>
     
    </div>
  )
}

export default App
