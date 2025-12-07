import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../service/auth";
import { motion } from "framer-motion";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      const claims = await login(identifier, password);
      if (claims.role === "ADMIN") nav("/admin/dashboard");
      else nav("/employee/profile");
    } catch (err) {
      setError(err.response?.data || err.message);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #b9f6e3, #dffffa)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {/* MAIN WRAPPER */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* LOGIN CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "40px",
            width: "550px",
            boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              background: "#1FAA59",
              width: "60px",
              height: "60px",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              fontSize: "22px",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            EMS
          </div>

          <h3 className="text-center mb-4" style={{ color: "#1FAA59" }}>
            Employee Portal
          </h3>

          {error && (
            <div className="alert alert-danger">{String(error)}</div>
          )}

          <form onSubmit={submit}>
            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Enter Email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              className="btn btn-success w-100"
              style={{
                background: "#1FAA59",
                border: "none",
                padding: "10px",
                fontWeight: "600",
              }}
            >
              Login
            </button>
          </form>
        </motion.div>

        {/* IMAGE SECTION */}
        <motion.img
          src="/empimage.jpg"
          alt="team"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            maxWidth:"500px",
          width:"100%",
          height:"500px",
        borderRadius:"16px",
        boxShadow:"0px 10px 30px ",
      }}
        />
      </div>
    </div>
  );
}
