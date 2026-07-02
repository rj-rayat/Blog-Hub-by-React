import React from 'react'
import Nav from '../components/Nav'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'

export default function MainLayout() {
  return (
    <>
        <Nav></Nav>
        <Outlet></Outlet>
        <Footer/>
        
    </>
  )
}
