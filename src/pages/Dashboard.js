import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <h1 className="dashboard-title">Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Notes</h3>
          <p>12</p>
        </div>

        <div className="stat-card">
          <h3>Total Downloads</h3>
          <p>245</p>
        </div>

        <div className="stat-card">
          <h3>Total Likes</h3>
          <p>89</p>
        </div>
      </div>

      <div className="uploaded-notes">
        <h2>Your Uploaded Notes</h2>

        <div className="note-item">
          <span>Data Structures</span>
          <button>View</button>
        </div>

        <div className="note-item">
          <span>Operating Systems</span>
          <button>View</button>
        </div>

        <div className="note-item">
          <span>DBMS Notes</span>
          <button>View</button>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
