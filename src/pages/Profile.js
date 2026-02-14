import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-container">

      <div className="profile-card">
        <h2>User Profile</h2>

        <div className="profile-info">
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Email:</strong> john@example.com</p>
          <p><strong>Branch:</strong> CSE</p>
        </div>
      </div>

      <div className="profile-notes">
        <h3>Your Uploaded Notes</h3>

        <div className="profile-note-item">
          <span>Data Structures</span>
          <button>View</button>
        </div>

        <div className="profile-note-item">
          <span>Operating Systems</span>
          <button>View</button>
        </div>

      </div>

    </div>
  );
}

export default Profile;
