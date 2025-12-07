// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../lib/api";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function AdminDashboard() {
  const [countEmp, setCountEmp] = useState(0);
  const [countPay, setCountPay] = useState(0);

  useEffect(() => {
    api.get("/api/admin/employees").then((r) => setCountEmp(r.data.length));
    api.get("/api/admin/payslips").then((r) => setCountPay(r.data.length));
  }, []);

  // Dummy graph data (NO backend required)
  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Payslips Uploaded",
        data: [2, 4, 3, 6, 8, countPay], // last value is real
        borderColor: "#228B22",
        backgroundColor: "rgba(34,139,34,0.3)",
        tension: 0.4,
      }
    ]
  };

  return (
    <div>
      <h3 className="mb-4">Admin Dashboard</h3>

      {/* STATS CARDS */}
      <div className="row">
        <motion.div className="col-md-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="card-custom text-center">
            <h5>Total Employees</h5>
            <h1 className="text-primary-custom">{countEmp}</h1>
          </div>
        </motion.div>

        <motion.div className="col-md-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="card-custom text-center">
            <h5>Total Payslips</h5>
            <h1 className="text-primary-custom">{countPay}</h1>
          </div>
        </motion.div>

        <motion.div className="col-md-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="card-custom text-center">
            <h5>Active Projects</h5>
            <h1 className="text-primary-custom">{Math.floor(countEmp / 2)}</h1>
          </div>
        </motion.div>
      </div>

      {/* GRAPH CARD */}
      <div className="card-custom mt-4">
        <h5>Payslip Upload Trend</h5>
        <Line data={chartData} height={90} />
      </div>
    </div>
  );
}
