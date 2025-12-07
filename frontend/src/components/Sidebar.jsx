// src/components/Sidebar.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'
import { getCurrentUser } from '../service/auth'

export default function Sidebar(){
  const user = getCurrentUser()
  const role = user?.role

  return (
    <div>
      <div className="d-flex align-items-center mb-4">
        <div style={{
          width:48, height:48, borderRadius:8, 
          background:'var(--primary)', display:'flex',
          alignItems:'center', justifyContent:'center',
          color:'#fff', fontWeight:700
        }}>
          EMS
        </div>

        <div className="ms-2">
          <div className="fw-bold text-primary-custom">EMS</div>
          <div className="text-muted small">Employee Portal</div>
        </div>
      </div>

      <nav className="nav flex-column">

        {/* ADMIN MENU */}
        {role === "ADMIN" && (
          <>
            <NavLink to="/admin/dashboard" className="nav-link">Dashboard</NavLink>
            <NavLink to="/admin/profile" className="nav-link">My Profile</NavLink>
            <NavLink to="/admin/employees" className="nav-link">Employees</NavLink>
            <NavLink to="/admin/payslips" className="nav-link">Payslips</NavLink>
          </>
        )}

        {/* EMPLOYEE MENU */}
        {role === "EMPLOYEE" && (
          <>
            <NavLink to="/employee/profile" className="nav-link">My Profile</NavLink>
            <NavLink to="/employee/payslips" className="nav-link">Payslips</NavLink>
          </>
        )}

      </nav>
    </div>
  )
}
