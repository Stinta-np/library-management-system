import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/";
  };

  return (
    <div style={{ background: "#f4fff4", minHeight: "100vh" }}>
      
      <div className="container pt-5">

        <h2 className="mb-4" style={{ color: "#2ecc71", fontWeight: "bold" }}>
          📚 Dashboard
        </h2>

        <div className="card p-4 shadow border-0"
          style={{ borderRadius: "15px" }}>

          <h5 style={{ color: "#1e8449" }}>
            Welcome to Library System 🚀
          </h5>

          <p>Manage books and borrowing system easily.</p>

          <Link to="/books" className="btn me-2"
            style={{
              backgroundColor: "#2ecc71",
              color: "white",
              fontWeight: "bold"
            }}>
            View Books
          </Link>

          <button onClick={handleLogout} className="btn"
            style={{
              backgroundColor: "#f1c40f",
              color: "black",
              fontWeight: "bold"
            }}>
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;