import React from 'react'
import Header from './shared/Header'
import Footer from './shared/Footer'
import { Outlet } from 'react-router'

const Layout = () => {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    
    
    </>
  )
}

export default Layout