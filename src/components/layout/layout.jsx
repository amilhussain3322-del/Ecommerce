
import React from 'react'
import Navbar from '../navbar/navbar'
import Footer from '../footer/footer'

export default function Layout({children}) {
  return (
    <div>
      <Navbar />
      <div className="parent">
        {children}
      </div>
      <Footer />
    </div>
  )
}
