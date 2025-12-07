import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function Profile() {
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    api.get("/api/employees/me").then((res) => setEmp(res.data));
  }, []);

  if (!emp) return <div>Loading...</div>;

  return (
    <div>
      <h3 className="mb-3">My Profile</h3>

      {/* Basic */}
      <div className="card-custom mb-4">
        <h5>Basic Info</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Name:</strong><div>{emp.fullName}</div></div>
          <div className="col-md-4"><strong>Employment Code:</strong><div>{emp.employmentCode}</div></div>
          <div className="col-md-4"><strong>Gender:</strong><div>{emp.gender}</div></div>

          <div className="col-md-4 mt-3"><strong>DOB:</strong><div>{emp.dateOfBirth}</div></div>
          <div className="col-md-4 mt-3"><strong>Age:</strong><div>{emp.age}</div></div>
        </div>
      </div>

      {/* Contact */}
      <div className="card-custom mb-4">
        <h5>Contact Info</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Mobile:</strong><div>{emp.mobile}</div></div>
          <div className="col-md-4"><strong>Personal Email:</strong><div>{emp.personalEmail}</div></div>
          <div className="col-md-4"><strong>Emergency Contact:</strong><div>{emp.emergencyContactName} ({emp.emergencyContactMobile})</div></div>
        </div>
      </div>

      {/* Addresses */}
      <div className="card-custom mb-4">
        <h5>Addresses</h5>

        <h6>Current Address</h6>
        <div>{emp.currentAddressLine1}</div>
        <div>{emp.currentAddressLine2}</div>
        <div>{emp.currentCity} - {emp.currentPincode}</div>

        <h6 className="mt-3">Permanent Address</h6>
        <div>{emp.permanentAddressLine1}</div>
        <div>{emp.permanentAddressLine2}</div>
        <div>{emp.permanentCity} - {emp.permanentPincode}</div>
      </div>

      {/* Office */}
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
          <div className="col-md-4 mt-3"><strong>Date Of Joining:</strong><div>{emp.dateOfJoining}</div></div>
        </div>
      </div>

      {/* Finance */}
      <div className="card-custom mb-4">
        <h5>Financial Info</h5>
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
    </div>
  );
}
