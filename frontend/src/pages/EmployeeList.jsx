import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function EmployeeList(){
  const [employees, setEmployees] = useState([])
  const nav = useNavigate()

  useEffect(() => {
  api.get("/api/admin/employees").then((res) => {
    // Remove admin using employmentCode or role
    const filtered = res.data.filter(emp => emp.role !== "ADMIN");
    setEmployees(filtered);
  });
}, []);


  function deleteEmp(id) {
  if (!window.confirm("Are you sure?")) return;

  api.delete(`/api/admin/employees/${id}`)
    .then(() => {
      setEmployees(prev => prev.filter(e => e.id !== id));
    })
    .catch(err => {
      alert("Delete failed: " + (err.response?.data || err.message));
    });
}


  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Employees</h4>
        <Link to="/admin/employees/create" className="btn btn-primary btn-primary-custom">Create Employee</Link>
      </div>

      <div className="card-custom">
        <table className="table mb-0">
          <thead className="table-light">
            <tr><th>Name</th><th>Employment Code</th><th>Company Email</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <motion.tr key={emp.id} initial={{opacity:0, y:6}} animate={{opacity:1, y:0}}>
                <td>{emp.fullName}</td>
                <td>{emp.employmentCode}</td>
                <td>{emp.companyEmail}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-link" onClick={()=>nav(`/admin/employees/${emp.id}`)}>View</button>
                    <button className="btn btn-sm btn-danger" onClick={()=>deleteEmp(emp.id)}>Delete</button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
