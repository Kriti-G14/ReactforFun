import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import {Outlet} from 'react-router-dom'
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      </>
  )
}

export default Layout
// here Outlet keeps on changing 
// this Outle used Layout as a base and whatever will be inside this layout  it will be kept same and Outlet will be differ 