import React from 'react'
import Topvar from './src/Components/Topvar'
import Footer from './src/Components/Footer'
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    
    <>
    
    <Topvar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout