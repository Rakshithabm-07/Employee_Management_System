// src/App.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeList from './pages/EmployeeList'
import EmployeeDetails from './pages/EmployeeDetails'
import EmployeeForm from './pages/EmployeeFrom'
import PayslipUpload from './pages/PayslipUpload'
import Profile from './pages/Profile'
import AdminProfile from './pages/AdminProfile'
import Layout from './components/Layout'
import MyPayslips from './pages/MypaySlips'
import ProtectedRoute from './routes/ProtectedRoute'

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />

      <Route path="/admin/*" element={
  <ProtectedRoute role="ADMIN">
    <Layout>
      <Routes>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="employees" element={<EmployeeList />} />
        <Route path="employees/create" element={<EmployeeForm />} />
        <Route path="employees/:id" element={<EmployeeDetails />} />
        <Route path="payslips" element={<PayslipUpload />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Routes>
    </Layout>
  </ProtectedRoute>
} />
      <Route path="/employee/*" element={
        <ProtectedRoute role="EMPLOYEE">
          <Layout>
            <Routes>
              <Route path="profile" element={<Profile/>} />
              <Route index element={<Navigate to="profile" replace/>} />
              <Route path="payslips" element={<MyPayslips />} />
            </Routes>
          </Layout>
        </ProtectedRoute>
      } />

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
