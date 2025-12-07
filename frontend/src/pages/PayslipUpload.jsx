import React, { useState } from 'react'
import api from '../lib/api'
import { motion } from 'framer-motion'

export default function PayslipUpload(){
  const [employeeId, setEmployeeId] = useState('')
  const [monthYear, setMonthYear] = useState('')
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState(null)

  async function upload(e){
    e.preventDefault()
    if (!employeeId || !monthYear || !file) { alert('Fill all fields'); return }
    const fd = new FormData()
    fd.append('file', file)
    fd.append('monthYear', monthYear)
    try {
      await api.post(`/api/admin/employees/${employeeId}/payslips`, fd, { headers: { 'Content-Type': 'multipart/form-data' }})
      setMsg('Uploaded successfully')
    } catch (err) {
      setMsg('Upload failed: ' + (err.response?.data || err.message))
    }
  }

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}}>
      <div className="card-custom" style={{maxWidth:600}}>
        <h4>Upload Payslip</h4>
        <form onSubmit={upload}>
          <div className="mb-2">
            <input className="form-control" placeholder="Employee ID" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} />
          </div>
          <div className="mb-2">
            <input className="form-control" placeholder="Month-Year (YYYY-MM)" value={monthYear} onChange={e=>setMonthYear(e.target.value)} />
          </div>
          <div className="mb-2">
            <input type="file" accept="application/pdf" className="form-control" onChange={e=>setFile(e.target.files[0])} />
          </div>
          <button className="btn btn-primary btn-primary-custom">Upload</button>
        </form>
        {msg && <div className="mt-3">{msg}</div>}
      </div>
    </motion.div>
  )
}
