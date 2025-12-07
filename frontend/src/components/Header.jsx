// src/components/Header.jsx
import React from 'react'
import { getCurrentUser, logout } from '../service/auth'
import { useNavigate } from 'react-router-dom'

export default function Header(){
  const user = getCurrentUser()
  const nav = useNavigate()
  function doLogout(){ logout(); nav('/login') }

  return (
    <header className="app-header d-flex align-items-center justify-content-between px-3" style={{height:64}}>
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-outline-secondary btn-sm">☰</button>
        <h5 className="mb-0">Dashboard</h5>
      </div>
      <div className="d-flex align-items-center gap-3">
        <div className="small text-muted">{user?.role ?? ''}</div>
        <button className="btn btn-link text-danger" onClick={doLogout}>Logout</button>
      </div>
    </header>
  )
}
