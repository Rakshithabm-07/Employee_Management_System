import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../lib/api'

const emptyProject = () => ({
  projectCode: '',
  projectName: '',
  clientName: '',
  startDate: '',
  endDate: '',
  reportingManager: ''
})

const emptyHistory = () => ({
  companyName: '',
  startDate: '',
  endDate: ''
})

function validateForm(form) {
  const errors = {}

  // Basic validations
  if (!form.employmentCode || !/^\d{6}$/.test(form.employmentCode)) {
    errors.employmentCode = 'Employment code is required and must be exactly 6 digits.'
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'Password is required (min 6 characters).'
  }
  if (!form.fullName) errors.fullName = 'Full name is required.'
  if (!form.dateOfBirth) errors.dateOfBirth = 'Date of birth is required.'
  if (!form.gender) errors.gender = 'Gender is required.'
  if (!form.age || isNaN(Number(form.age)) || Number(form.age) <= 0) errors.age = 'Valid age is required.'

  // Current address
  if (!form.currentCity) errors.currentCity = 'Current city is required.'
  if (!form.currentAddressLine1) errors.currentAddressLine1 = 'Current address line 1 is required.'
  if (!form.currentPincode || !/^\d{6}$/.test(form.currentPincode)) errors.currentPincode = 'Current pincode must be 6 digits.'

  // Permanent address
  if (!form.permanentCity) errors.permanentCity = 'Permanent city is required.'
  if (!form.permanentAddressLine1) errors.permanentAddressLine1 = 'Permanent address line 1 is required.'
  if (!form.permanentPincode || !/^\d{6}$/.test(form.permanentPincode)) errors.permanentPincode = 'Permanent pincode must be 6 digits.'

  // Contact
  if (!form.mobile || !/^\d{10}$/.test(form.mobile)) errors.mobile = 'Mobile is required and must be 10 digits.'
  if (!form.personalEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.personalEmail)) errors.personalEmail = 'Valid personal email is required.'
  if (!form.emergencyContactName) errors.emergencyContactName = 'Emergency contact name is required.'
  if (!form.emergencyContactMobile || !/^\d{10}$/.test(form.emergencyContactMobile)) errors.emergencyContactMobile = 'Emergency contact mobile must be 10 digits.'

  // Company / Office
  if (!form.companyEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.companyEmail)) errors.companyEmail = 'Valid company email is required.'
  if (!form.officePhone || !/^\d{8,12}$/.test(form.officePhone)) errors.officePhone = 'Office phone must be 8-12 digits.'
  if (!form.officeCity) errors.officeCity = 'Office city is required.'
  if (!form.officeAddressLine1) errors.officeAddressLine1 = 'Office address line1 is required.'
  if (!form.officePincode || !/^\d{6}$/.test(form.officePincode)) errors.officePincode = 'Office pincode must be 6 digits.'
  if (!form.reportingManager) errors.reportingManager = 'Reporting manager is required.'
  if (!form.hrName) errors.hrName = 'HR name is required.'
  if (!form.dateOfJoining) errors.dateOfJoining = 'Date of joining is required.'

  // Finance
  if (!form.pan || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan)) {
    // PAN pattern (India) - basic check; backend can enforce stricter rules
    errors.pan = 'PAN is required and must match pattern (e.g. ABCDE1234F).'
  }
  if (!form.aadhar || !/^\d{12}$/.test(form.aadhar)) errors.aadhar = 'Aadhar must be 12 digits.'
  if (!form.bankName) errors.bankName = 'Bank name is required.'
  if (!form.bankBranch) errors.bankBranch = 'Bank branch is required.'
  if (!form.bankIfsc || !/^[A-Za-z0-9]{11}$/.test(form.bankIfsc)) errors.bankIfsc = 'IFSC must be 11 characters.'
  if (!form.ctcBreakup) errors.ctcBreakup = 'CTC breakup is required.'

  // Projects: if any project entry exists, ensure required fields present for each
  if (!Array.isArray(form.projects) || form.projects.length === 0) {
    // allow empty projects array if backend accepts it; if backend requires at least 1, uncomment below
    // errors.projects = 'At least one project is required.'
  } else {
    form.projects.forEach((p, idx) => {
      if (!p.projectCode) errors[`projects.${idx}.projectCode`] = 'Project code required.'
      if (!p.projectName) errors[`projects.${idx}.projectName`] = 'Project name required.'
      if (!p.startDate) errors[`projects.${idx}.startDate`] = 'Project start date required.'
      // endDate optional (could be ongoing)
    })
  }

  // Employment history: optional but validate entries if present
  if (!Array.isArray(form.employmentHistory) || form.employmentHistory.length === 0) {
    // OK
  } else {
    form.employmentHistory.forEach((h, idx) => {
      if (!h.companyName) errors[`employmentHistory.${idx}.companyName`] = 'Company name required.'
      if (!h.startDate) errors[`employmentHistory.${idx}.startDate`] = 'Start date required.'
      if (!h.endDate) errors[`employmentHistory.${idx}.endDate`] = 'End date required.'
    })
  }

  return errors
}

export default function EmployeeForm(){
  const navigate = useNavigate()

  const [form, setForm] = useState({
    employmentCode: '',
    password: '',
    fullName: '',
    dateOfBirth: '',
    gender: 'Male',
    age: '',

    currentCity: '',
    currentAddressLine1: '',
    currentAddressLine2: '',
    currentPincode: '',

    permanentCity: '',
    permanentAddressLine1: '',
    permanentAddressLine2: '',
    permanentPincode: '',

    mobile: '',
    personalEmail: '',
    emergencyContactName: '',
    emergencyContactMobile: '',

    companyEmail: '',
    officePhone: '',
    officeCity: '',
    officeAddressLine1: '',
    officeAddressLine2: '',
    officePincode: '',
    reportingManager: '',
    hrName: '',
    dateOfJoining: '',

    pan: '',
    aadhar: '',
    bankName: '',
    bankBranch: '',
    bankIfsc: '',
    ctcBreakup: '',

    projects: [ emptyProject() ],
    employmentHistory: [ emptyHistory() ]
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  function setField(key, value) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  // Project handlers
  function updateProject(index, key, value) {
    setForm(prev => {
      const projects = [...prev.projects]
      projects[index] = { ...projects[index], [key]: value }
      return { ...prev, projects }
    })
  }
  function addProject() {
    setForm(prev => ({ ...prev, projects: [...prev.projects, emptyProject()] }))
  }
  function removeProject(index) {
    setForm(prev => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }))
  }

  // History handlers
  function updateHistory(index, key, value) {
    setForm(prev => {
      const employmentHistory = [...prev.employmentHistory]
      employmentHistory[index] = { ...employmentHistory[index], [key]: value }
      return { ...prev, employmentHistory }
    })
  }
  function addHistory() {
    setForm(prev => ({ ...prev, employmentHistory: [...prev.employmentHistory, emptyHistory()] }))
  }
  function removeHistory(index) {
    setForm(prev => ({ ...prev, employmentHistory: prev.employmentHistory.filter((_, i) => i !== index) }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError(null)
    const validation = validateForm(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      // scroll to top to show errors
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setLoading(true)
    try {
      // ensure numeric conversion where needed
      const payload = {
        ...form,
        age: Number(form.age)
      }
      // send to backend
      await api.post('/api/admin/employees', payload)
      // on success navigate back to list
      navigate('/admin/employees')
    } catch (err) {
      // unify server error message
      setServerError(err.response?.data || err.message || 'Failed to create employee')
      // if backend returns field errors you can map them here
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="card-custom">
        <h4 className="mb-3">Create Employee</h4>

        {serverError && <div className="alert alert-danger">{String(serverError)}</div>}
        {Object.keys(errors).length > 0 && (
          <div className="alert alert-warning">
            Please fix the validation errors highlighted below.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* ROW 1: Employment code, password */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Employment Code</label>
              <input className={`form-control ${errors.employmentCode ? 'is-invalid' : ''}`}
                     value={form.employmentCode}
                     onChange={e => setField('employmentCode', e.target.value)} />
              {errors.employmentCode && <div className="invalid-feedback">{errors.employmentCode}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Password</label>
              <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                     value={form.password}
                     onChange={e => setField('password', e.target.value)} />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>
          </div>

          {/* ROW 2: Name, DOB */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                     value={form.fullName}
                     onChange={e => setField('fullName', e.target.value)} />
              {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Date of Birth</label>
              <input type="date" className={`form-control ${errors.dateOfBirth ? 'is-invalid' : ''}`}
                     value={form.dateOfBirth}
                     onChange={e => setField('dateOfBirth', e.target.value)} />
              {errors.dateOfBirth && <div className="invalid-feedback">{errors.dateOfBirth}</div>}
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Gender</label>
              <select className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                      value={form.gender}
                      onChange={e => setField('gender', e.target.value)}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
            </div>
          </div>

          {/* ROW 3: Age */}
          <div className="row">
            <div className="col-md-2 mb-3">
              <label className="form-label">Age</label>
              <input type="number" min="0" className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                     value={form.age} onChange={e => setField('age', e.target.value)} />
              {errors.age && <div className="invalid-feedback">{errors.age}</div>}
            </div>
          </div>

          <hr />

          {/* Current Address */}
          <h6>Current Address</h6>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">City</label>
              <input className={`form-control ${errors.currentCity ? 'is-invalid' : ''}`}
                     value={form.currentCity} onChange={e => setField('currentCity', e.target.value)} />
              {errors.currentCity && <div className="invalid-feedback">{errors.currentCity}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Pincode</label>
              <input className={`form-control ${errors.currentPincode ? 'is-invalid' : ''}`}
                     value={form.currentPincode} onChange={e => setField('currentPincode', e.target.value)} />
              {errors.currentPincode && <div className="invalid-feedback">{errors.currentPincode}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Address Line 1</label>
              <input className={`form-control ${errors.currentAddressLine1 ? 'is-invalid' : ''}`}
                     value={form.currentAddressLine1} onChange={e => setField('currentAddressLine1', e.target.value)} />
              {errors.currentAddressLine1 && <div className="invalid-feedback">{errors.currentAddressLine1}</div>}
            </div>
            <div className="col-md-12 mb-3">
              <label className="form-label">Address Line 2</label>
              <input className="form-control" value={form.currentAddressLine2} onChange={e => setField('currentAddressLine2', e.target.value)} />
            </div>
          </div>

          <hr />

          {/* Permanent Address */}
          <h6>Permanent Address</h6>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">City</label>
              <input className={`form-control ${errors.permanentCity ? 'is-invalid' : ''}`}
                     value={form.permanentCity} onChange={e => setField('permanentCity', e.target.value)} />
              {errors.permanentCity && <div className="invalid-feedback">{errors.permanentCity}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Pincode</label>
              <input className={`form-control ${errors.permanentPincode ? 'is-invalid' : ''}`}
                     value={form.permanentPincode} onChange={e => setField('permanentPincode', e.target.value)} />
              {errors.permanentPincode && <div className="invalid-feedback">{errors.permanentPincode}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Address Line 1</label>
              <input className={`form-control ${errors.permanentAddressLine1 ? 'is-invalid' : ''}`}
                     value={form.permanentAddressLine1} onChange={e => setField('permanentAddressLine1', e.target.value)} />
              {errors.permanentAddressLine1 && <div className="invalid-feedback">{errors.permanentAddressLine1}</div>}
            </div>
            <div className="col-md-12 mb-3">
              <label className="form-label">Address Line 2</label>
              <input className="form-control" value={form.permanentAddressLine2} onChange={e => setField('permanentAddressLine2', e.target.value)} />
            </div>
          </div>

          <hr />

          {/* Contact */}
          <h6>Contact</h6>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Mobile</label>
              <input className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                     value={form.mobile} onChange={e => setField('mobile', e.target.value)} />
              {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Personal Email</label>
              <input className={`form-control ${errors.personalEmail ? 'is-invalid' : ''}`}
                     value={form.personalEmail} onChange={e => setField('personalEmail', e.target.value)} />
              {errors.personalEmail && <div className="invalid-feedback">{errors.personalEmail}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Emergency Contact Name</label>
              <input className={`form-control ${errors.emergencyContactName ? 'is-invalid' : ''}`}
                     value={form.emergencyContactName} onChange={e => setField('emergencyContactName', e.target.value)} />
              {errors.emergencyContactName && <div className="invalid-feedback">{errors.emergencyContactName}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Emergency Contact Mobile</label>
              <input className={`form-control ${errors.emergencyContactMobile ? 'is-invalid' : ''}`}
                     value={form.emergencyContactMobile} onChange={e => setField('emergencyContactMobile', e.target.value)} />
              {errors.emergencyContactMobile && <div className="invalid-feedback">{errors.emergencyContactMobile}</div>}
            </div>
          </div>

          <hr />

          {/* Company / Office */}
          <h6>Office & Company</h6>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Company Email</label>
              <input className={`form-control ${errors.companyEmail ? 'is-invalid' : ''}`}
                     value={form.companyEmail} onChange={e => setField('companyEmail', e.target.value)} />
              {errors.companyEmail && <div className="invalid-feedback">{errors.companyEmail}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Office Phone</label>
              <input className={`form-control ${errors.officePhone ? 'is-invalid' : ''}`}
                     value={form.officePhone} onChange={e => setField('officePhone', e.target.value)} />
              {errors.officePhone && <div className="invalid-feedback">{errors.officePhone}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Office City</label>
              <input className={`form-control ${errors.officeCity ? 'is-invalid' : ''}`}
                     value={form.officeCity} onChange={e => setField('officeCity', e.target.value)} />
              {errors.officeCity && <div className="invalid-feedback">{errors.officeCity}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Office Address Line 1</label>
              <input className={`form-control ${errors.officeAddressLine1 ? 'is-invalid' : ''}`}
                     value={form.officeAddressLine1} onChange={e => setField('officeAddressLine1', e.target.value)} />
              {errors.officeAddressLine1 && <div className="invalid-feedback">{errors.officeAddressLine1}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Office Address Line 2</label>
              <input className="form-control" value={form.officeAddressLine2} onChange={e => setField('officeAddressLine2', e.target.value)} />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Office Pincode</label>
              <input className={`form-control ${errors.officePincode ? 'is-invalid' : ''}`}
                     value={form.officePincode} onChange={e => setField('officePincode', e.target.value)} />
              {errors.officePincode && <div className="invalid-feedback">{errors.officePincode}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Reporting Manager</label>
              <input className={`form-control ${errors.reportingManager ? 'is-invalid' : ''}`}
                     value={form.reportingManager} onChange={e => setField('reportingManager', e.target.value)} />
              {errors.reportingManager && <div className="invalid-feedback">{errors.reportingManager}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">HR Name</label>
              <input className={`form-control ${errors.hrName ? 'is-invalid' : ''}`}
                     value={form.hrName} onChange={e => setField('hrName', e.target.value)} />
              {errors.hrName && <div className="invalid-feedback">{errors.hrName}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Date of Joining</label>
              <input type="date" className={`form-control ${errors.dateOfJoining ? 'is-invalid' : ''}`}
                     value={form.dateOfJoining} onChange={e => setField('dateOfJoining', e.target.value)} />
              {errors.dateOfJoining && <div className="invalid-feedback">{errors.dateOfJoining}</div>}
            </div>
          </div>

          <hr />

          {/* Finance */}
          <h6>Finance</h6>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">PAN</label>
              <input className={`form-control ${errors.pan ? 'is-invalid' : ''}`}
                     value={form.pan} onChange={e => setField('pan', e.target.value.toUpperCase())} />
              {errors.pan && <div className="invalid-feedback">{errors.pan}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Aadhar</label>
              <input className={`form-control ${errors.aadhar ? 'is-invalid' : ''}`}
                     value={form.aadhar} onChange={e => setField('aadhar', e.target.value)} />
              {errors.aadhar && <div className="invalid-feedback">{errors.aadhar}</div>}
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Bank Name</label>
              <input className={`form-control ${errors.bankName ? 'is-invalid' : ''}`}
                     value={form.bankName} onChange={e => setField('bankName', e.target.value)} />
              {errors.bankName && <div className="invalid-feedback">{errors.bankName}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Bank Branch</label>
              <input className={`form-control ${errors.bankBranch ? 'is-invalid' : ''}`}
                     value={form.bankBranch} onChange={e => setField('bankBranch', e.target.value)} />
              {errors.bankBranch && <div className="invalid-feedback">{errors.bankBranch}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Bank IFSC</label>
              <input className={`form-control ${errors.bankIfsc ? 'is-invalid' : ''}`}
                     value={form.bankIfsc} onChange={e => setField('bankIfsc', e.target.value.toUpperCase())} />
              {errors.bankIfsc && <div className="invalid-feedback">{errors.bankIfsc}</div>}
            </div>

            <div className="col-md-12 mb-3">
              <label className="form-label">CTC Breakup</label>
              <textarea className={`form-control ${errors.ctcBreakup ? 'is-invalid' : ''}`} rows="3"
                        value={form.ctcBreakup} onChange={e => setField('ctcBreakup', e.target.value)} />
              {errors.ctcBreakup && <div className="invalid-feedback">{errors.ctcBreakup}</div>}
            </div>
          </div>

          <hr />

          {/* Projects array */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="mb-0">Projects</h6>
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={addProject}>Add Project</button>
            </div>

            {form.projects.map((p, i) => (
              <div key={i} className="border rounded p-3 mb-3">
                <div className="row">
                  <div className="col-md-3 mb-2">
                    <label className="form-label">Project Code</label>
                    <input className={`form-control ${errors[`projects.${i}.projectCode`] ? 'is-invalid' : ''}`}
                           value={p.projectCode} onChange={e => updateProject(i, 'projectCode', e.target.value)} />
                    {errors[`projects.${i}.projectCode`] && <div className="invalid-feedback">{errors[`projects.${i}.projectCode`]}</div>}
                  </div>
                  <div className="col-md-5 mb-2">
                    <label className="form-label">Project Name</label>
                    <input className={`form-control ${errors[`projects.${i}.projectName`] ? 'is-invalid' : ''}`}
                           value={p.projectName} onChange={e => updateProject(i, 'projectName', e.target.value)} />
                    {errors[`projects.${i}.projectName`] && <div className="invalid-feedback">{errors[`projects.${i}.projectName`]}</div>}
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="form-label">Client Name</label>
                    <input className="form-control" value={p.clientName} onChange={e => updateProject(i, 'clientName', e.target.value)} />
                  </div>

                  <div className="col-md-3 mb-2">
                    <label className="form-label">Start Date</label>
                    <input type="date" className={`form-control ${errors[`projects.${i}.startDate`] ? 'is-invalid' : ''}`}
                           value={p.startDate} onChange={e => updateProject(i, 'startDate', e.target.value)} />
                    {errors[`projects.${i}.startDate`] && <div className="invalid-feedback">{errors[`projects.${i}.startDate`]}</div>}
                  </div>

                  <div className="col-md-3 mb-2">
                    <label className="form-label">End Date</label>
                    <input type="date" className="form-control" value={p.endDate} onChange={e => updateProject(i, 'endDate', e.target.value)} />
                  </div>

                  <div className="col-md-6 mb-2">
                    <label className="form-label">Project Reporting Manager</label>
                    <input className="form-control" value={p.reportingManager} onChange={e => updateProject(i, 'reportingManager', e.target.value)} />
                  </div>

                  <div className="col-12 text-end">
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => removeProject(i)}>Remove Project</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr />

          {/* Employment history array */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="mb-0">Employment History</h6>
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={addHistory}>Add History</button>
            </div>

            {form.employmentHistory.map((h, i) => (
              <div key={i} className="border rounded p-3 mb-3">
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <label className="form-label">Company Name</label>
                    <input className={`form-control ${errors[`employmentHistory.${i}.companyName`] ? 'is-invalid' : ''}`}
                           value={h.companyName} onChange={e => updateHistory(i, 'companyName', e.target.value)} />
                    {errors[`employmentHistory.${i}.companyName`] && <div className="invalid-feedback">{errors[`employmentHistory.${i}.companyName`]}</div>}
                  </div>

                  <div className="col-md-3 mb-2">
                    <label className="form-label">Start Date</label>
                    <input type="date" className={`form-control ${errors[`employmentHistory.${i}.startDate`] ? 'is-invalid' : ''}`}
                           value={h.startDate} onChange={e => updateHistory(i, 'startDate', e.target.value)} />
                    {errors[`employmentHistory.${i}.startDate`] && <div className="invalid-feedback">{errors[`employmentHistory.${i}.startDate`]}</div>}
                  </div>

                  <div className="col-md-3 mb-2">
                    <label className="form-label">End Date</label>
                    <input type="date" className={`form-control ${errors[`employmentHistory.${i}.endDate`] ? 'is-invalid' : ''}`}
                           value={h.endDate} onChange={e => updateHistory(i, 'endDate', e.target.value)} />
                    {errors[`employmentHistory.${i}.endDate`] && <div className="invalid-feedback">{errors[`employmentHistory.${i}.endDate`]}</div>}
                  </div>

                  <div className="col-12 text-end">
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => removeHistory(i)}>Remove History</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 d-flex justify-content-end">
            <button type="submit" className="btn btn-primary btn-primary-custom" disabled={loading}>
              {loading ? 'Creating...' : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  )
}
