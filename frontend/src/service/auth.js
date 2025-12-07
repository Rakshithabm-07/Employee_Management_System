// src/service/auth.js
import api from "../lib/api"
import { jwtDecode } from "jwt-decode"

// login using company email or employment code as `identifier`
export async function login(identifier, password){
  const res = await api.post('/api/auth/login', { identifier, password })
  const token = res.data.token || res.data // some backends return token directly
  localStorage.setItem('ems_token', token)
  let claims = null
  try {
    claims = jwtDecode(token)
  } catch (err) {
    // best-effort parsing: if decode fails, don't break the app
    claims = { role: 'EMPLOYEE' }
  }
  localStorage.setItem('ems_user', JSON.stringify(claims))
  return claims
}

export function logout(){
  localStorage.removeItem('ems_token')
  localStorage.removeItem('ems_user')
}

export function getCurrentUser(){
  try { return JSON.parse(localStorage.getItem('ems_user')) } 
  catch { return null }
}
