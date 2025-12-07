import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' }
})

// attach token if available
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('ems_token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

export default api
