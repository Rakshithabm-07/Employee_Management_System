// src/pages/AdminProfile.jsx
import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function AdminProfile() {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    api.get("/api/employees/me").then((res) => {
      setAdmin(res.data);
    });
  }, []);

  if (!admin) return <div>Loading admin details...</div>;

  return (
    <div>
      <h3 className="mb-3">Admin Profile</h3>

      {/* BASIC INFO */}
      <div className="card-custom mb-4">
        <h5>Basic Information</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Full Name:</strong><div>{admin.fullName}</div></div>
          <div className="col-md-4"><strong>Employment Code:</strong><div>{admin.employmentCode}</div></div>
          <div className="col-md-4"><strong>Gender:</strong><div>{admin.gender}</div></div>

          <div className="col-md-4 mt-3"><strong>Date of Birth:</strong><div>{admin.dateOfBirth}</div></div>
          <div className="col-md-4 mt-3"><strong>Age:</strong><div>{admin.age}</div></div>
          <div className="col-md-4 mt-3"><strong>Role:</strong><div>{admin.role}</div></div>
        </div>
      </div>

      {/* CONTACT INFO */}
      <div className="card-custom mb-4">
        <h5>Contact Information</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Mobile:</strong><div>{admin.mobile}</div></div>
          <div className="col-md-4"><strong>Personal Email:</strong><div>{admin.personalEmail}</div></div>
          <div className="col-md-4">
            <strong>Emergency Contact:</strong>
            <div>{admin.emergencyContactName} ({admin.emergencyContactMobile})</div>
          </div>
        </div>
      </div>

      {/* OFFICE DETAILS */}
      <div className="card-custom mb-4">
        <h5>Office / Company Details</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>Company Email:</strong><div>{admin.companyEmail}</div></div>
          <div className="col-md-4"><strong>Office Phone:</strong><div>{admin.officePhone}</div></div>
          <div className="col-md-4"><strong>Office City:</strong><div>{admin.officeCity}</div></div>

          <div className="col-md-6 mt-3"><strong>Office Address Line 1:</strong><div>{admin.officeAddressLine1}</div></div>
          <div className="col-md-6 mt-3"><strong>Office Address Line 2:</strong><div>{admin.officeAddressLine2}</div></div>

          <div className="col-md-4 mt-3"><strong>Pincode:</strong><div>{admin.officePincode}</div></div>

          <div className="col-md-4 mt-3"><strong>Reporting Manager:</strong><div>{admin.reportingManager}</div></div>
          <div className="col-md-4 mt-3"><strong>HR Name:</strong><div>{admin.hrName}</div></div>

          <div className="col-md-4 mt-3"><strong>Date of Joining:</strong><div>{admin.dateOfJoining}</div></div>
        </div>
      </div>

      {/* CURRENT ADDRESS */}
      <div className="card-custom mb-4">
        <h5>Current Address</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>City:</strong><div>{admin.currentCity}</div></div>
          <div className="col-md-4"><strong>Pincode:</strong><div>{admin.currentPincode}</div></div>
          <div className="col-md-12 mt-2"><strong>Address Line 1:</strong><div>{admin.currentAddressLine1}</div></div>
          <div className="col-md-12 mt-2"><strong>Address Line 2:</strong><div>{admin.currentAddressLine2}</div></div>
        </div>
      </div>

      {/* PERMANENT ADDRESS */}
      <div className="card-custom mb-4">
        <h5>Permanent Address</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>City:</strong><div>{admin.permanentCity}</div></div>
          <div className="col-md-4"><strong>Pincode:</strong><div>{admin.permanentPincode}</div></div>
          <div className="col-md-12 mt-2"><strong>Address Line 1:</strong><div>{admin.permanentAddressLine1}</div></div>
          <div className="col-md-12 mt-2"><strong>Address Line 2:</strong><div>{admin.permanentAddressLine2}</div></div>
        </div>
      </div>

      {/* FINANCIAL */}
      <div className="card-custom mb-4">
        <h5>Financial Information</h5>
        <div className="row mt-2">
          <div className="col-md-4"><strong>PAN:</strong><div>{admin.pan}</div></div>
          <div className="col-md-4"><strong>Aadhar:</strong><div>{admin.aadhar}</div></div>
          <div className="col-md-4"><strong>Bank Name:</strong><div>{admin.bankName}</div></div>

          <div className="col-md-4 mt-3"><strong>Bank Branch:</strong><div>{admin.bankBranch}</div></div>
          <div className="col-md-4 mt-3"><strong>IFSC:</strong><div>{admin.bankIfsc}</div></div>
          <div className="col-md-12 mt-3"><strong>CTC Breakup:</strong><div>{admin.ctcBreakup}</div></div>
        </div>
      </div>

      {/* ADMIN DOES NOT HAVE PROJECTS OR HISTORY */}
      <div className="alert alert-info">
        Admin account does not contain project or employment history records.
      </div>
    </div>
  );
}
