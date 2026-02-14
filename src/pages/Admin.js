import React from "react";
import "./Admin.css";

function Admin() {
  return (
    <div className="admin-container">
      <h1>Admin Panel</h1>

      <table className="notes-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Branch</th>
            <th>Semester</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data Structures</td>
            <td>CSE</td>
            <td>Semester 3</td>
            <td>
              <button className="delete-btn">Delete</button>
            </td>
          </tr>

          <tr>
            <td>Operating Systems</td>
            <td>CSE</td>
            <td>Semester 4</td>
            <td>
              <button className="delete-btn">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
