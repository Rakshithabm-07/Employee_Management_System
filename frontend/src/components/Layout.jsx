import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ children }){
  return (
    <div className="d-flex">
      <div className="sidebar p-3" style={{width: 260}}>
        <Sidebar />
      </div>
      <div className="flex-fill">
        <Header />
        <main style={{padding: 24}}>
          {children}
        </main>
      </div>
    </div>
  )
}
