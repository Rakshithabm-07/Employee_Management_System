import React, { useEffect, useState } from "react";
import api from "../lib/api";

export default function MyPayslips() {
  const [payslips, setPayslips] = useState([]);

  useEffect(() => {
    api.get("/api/employees/me/payslips").then((res) => {
      setPayslips(res.data);
    });
  }, []);

  function downloadSlip(monthYear) {
    const token = localStorage.getItem("ems_token");
    const url = `${import.meta.env.VITE_API_URL}/api/employees/me/payslips/${monthYear}`;

    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.blob())
      .then((blob) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${monthYear}.pdf`;
        a.click();
      });
  }

  return (
    <div>
      <h3 className="mb-3">My Payslips</h3>

      <div className="card-custom">
        {payslips.length === 0 && <div>No payslips available</div>}

        <ul className="list-group">
          {payslips.map((p, idx) => (
            <li className="list-group-item d-flex justify-content-between" key={idx}>
              <span>{p.monthYear}</span>
              <button 
                className="btn btn-sm btn-primary btn-primary-custom"
                onClick={() => downloadSlip(p.monthYear)}
              >
                Download
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
