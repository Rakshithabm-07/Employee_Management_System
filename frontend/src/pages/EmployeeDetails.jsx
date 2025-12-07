import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api";

export default function EmployeeDetails() {
  const { id } = useParams();

  const [emp, setEmp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payslips, setPayslips] = useState([]);

  useEffect(() => {
    // 1️⃣ Fetch ALL employees since backend doesn't support /employees/{id}
    api.get("/api/admin/employees").then((res) => {
      const found = res.data.find((e) => String(e.id) === String(id));
      setEmp(found || null);
      setLoading(false);
    });

    // 2️⃣ Fetch employee payslips (Admin only)
    api.get(`/api/admin/employees/${id}/payslips`)
      .then((res) => setPayslips(res.data))
      .catch(() => setPayslips([]));
      
  }, [id]);

  // 🔄 Show a loading indicator
  if (loading) return <div>Loading...</div>;

  // 🚫 If employee not found
  if (!emp) return <h3>No employee found.</h3>;

  return (
    <div>
      <h3 className="mb-3">Employee Details</h3>

      {/* Basic */}
      <div className="card-custom mb-4">
        <h5>Basic Information</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Employment Code:</strong><div>{emp.employmentCode}</div></div>
          <div className="col-md-4"><strong>Full Name:</strong><div>{emp.fullName}</div></div>
          <div className="col-md-4"><strong>Gender:</strong><div>{emp.gender}</div></div>

          <div className="col-md-4 mt-3"><strong>DOB:</strong><div>{emp.dateOfBirth}</div></div>
          <div className="col-md-4 mt-3"><strong>Age:</strong><div>{emp.age}</div></div>
        </div>
      </div>

      {/* Contact */}
      <div className="card-custom mb-4">
        <h5>Contact Details</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Mobile:</strong><div>{emp.mobile}</div></div>
          <div className="col-md-4"><strong>Personal Email:</strong><div>{emp.personalEmail}</div></div>
          <div className="col-md-4"><strong>Emergency Contact:</strong><div>{emp.emergencyContactName} ({emp.emergencyContactMobile})</div></div>
        </div>
      </div>

      {/* Address */}
      <div className="card-custom mb-4">
        <h5>Address Information</h5>

        <h6 className="mt-3 text-primary">Current Address</h6>
        <div>{emp.currentAddressLine1}</div>
        <div>{emp.currentAddressLine2}</div>
        <div>{emp.currentCity} - {emp.currentPincode}</div>

        <h6 className="mt-4 text-primary">Permanent Address</h6>
        <div>{emp.permanentAddressLine1}</div>
        <div>{emp.permanentAddressLine2}</div>
        <div>{emp.permanentCity} - {emp.permanentPincode}</div>
      </div>

      {/* Office Info */}
      <div className="card-custom mb-4">
        <h5>Company & Office Details</h5>

        <div className="row mt-2">
          <div className="col-md-4"><strong>Company Email:</strong><div>{emp.companyEmail}</div></div>
          <div className="col-md-4"><strong>Office Phone:</strong><div>{emp.officePhone}</div></div>
          <div className="col-md-4"><strong>Office City:</strong><div>{emp.officeCity}</div></div>

          <div className="col-md-6 mt-3"><strong>Office Address 1:</strong><div>{emp.officeAddressLine1}</div></div>
          <div className="col-md-6 mt-3"><strong>Office Address 2:</strong><div>{emp.officeAddressLine2}</div></div>

          <div className="col-md-4 mt-3"><strong>Reporting Manager:</strong><div>{emp.reportingManager}</div></div>
          <div className="col-md-4 mt-3"><strong>HR Name:</strong><div>{emp.hrName}</div></div>
          <div className="col-md-4 mt-3"><strong>Date of Joining:</strong><div>{emp.dateOfJoining}</div></div>
        </div>
      </div>

      {/* Finance */}
      <div className="card-custom mb-4">
        <h5>Financial Information</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>PAN:</strong><div>{emp.pan}</div></div>
          <div className="col-md-4"><strong>Aadhar:</strong><div>{emp.aadhar}</div></div>
          <div className="col-md-4"><strong>Bank:</strong><div>{emp.bankName} ({emp.bankBranch})</div></div>

          <div className="col-md-4 mt-3"><strong>IFSC:</strong><div>{emp.bankIfsc}</div></div>
          <div className="col-md-12 mt-3"><strong>CTC Breakup:</strong><div>{emp.ctcBreakup}</div></div>
        </div>
      </div>

      {/* Projects */}
      <div className="card-custom mb-4">
        <h5>Projects</h5>
        <ul className="list-group mt-2">
          {emp.projects?.map((p, i) => (
            <li className="list-group-item" key={i}>
              <strong>{p.projectName}</strong> ({p.projectCode})
              <div>Client: {p.clientName}</div>
              <div>{p.startDate} — {p.endDate}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Employment History */}
      <div className="card-custom mb-4">
        <h5>Employment History</h5>
        <ul className="list-group mt-2">
          {emp.employmentHistory?.map((h, i) => (
            <li className="list-group-item" key={i}>
              <strong>{h.companyName}</strong>
              <div>{h.startDate} — {h.endDate}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Payslips (Admin Only View) */}
      <div className="card-custom mb-4">
        <h5>Payslips</h5>
        {payslips.length === 0 && <div>No payslips found.</div>}

        <ul className="list-group mt-2">
          {payslips.map((p, i) => (
            <li className="list-group-item d-flex justify-content-between" key={i}>
              <span>{p.monthYear}</span>
              <a
                className="btn btn-sm btn-primary"
                href={`${import.meta.env.VITE_API_URL}/api/admin/employees/${id}/payslips/${p.monthYear}`}
                target="_blank"
              >
                View / Download
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
