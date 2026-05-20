import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("api/login/", {
        username,
        password,
      });

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("is_admin", res.data.is_admin);

      alert("Login Success 🚀");
      navigate("/dashboard");

    } catch (err) {
      console.log(err.response?.data);
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", background: "#f4fff4" }}>

      <div className="card p-4 shadow-lg border-0"
        style={{ width: "350px", borderRadius: "15px" }}>

        <h3 className="text-center mb-3"
          style={{ color: "#2ecc71", fontWeight: "bold" }}>
          📚 Library Login
        </h3>

        <form onSubmit={handleLogin}>

          <input
            className="form-control my-2"
            placeholder="Username"
            style={{ border: "2px solid #2ecc71" }}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="form-control my-2"
            type="password"
            placeholder="Password"
            style={{ border: "2px solid #f1c40f" }}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="btn w-100 mt-3"
            style={{
              backgroundColor: "#2ecc71",
              color: "white",
              fontWeight: "bold"
            }}>
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;