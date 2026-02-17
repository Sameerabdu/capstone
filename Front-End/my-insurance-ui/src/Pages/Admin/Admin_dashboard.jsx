import React from "react";
import "../pages.css";

const AdminDashboard = () => {
  return (
    <div className="page">
      <h2>Admin Dashboard</h2>

      {/* KPI Cards */}
      <div className="cards">
        <div className="card">
          <h4>Total Users</h4>
          <h2>32</h2>
        </div>

        <div className="card">
          <h4>Active Users</h4>
          <h2>28</h2>
        </div>

        <div className="card">
          <h4>Roles</h4>
          <h2>4</h2>
          <p className="small-text">UW / Claims / Reinsurance / Admin</p>
        </div>

        <div className="card warning-card">
          <h4>Pending Actions</h4>
          <h2>3</h2>
          <p className="small-text">Password reset requests</p>
        </div>
      </div>

      {/* System Stats */}
      <h3>System Information</h3>
      <div className="system-box">
        <p><strong>System Version:</strong> 1.0.3</p>
        <p><strong>Last Backup:</strong> 2026-01-10 14:22</p>
        <p><strong>Server Status:</strong> Running</p>
      </div>

      {/* Recent User Activity */}
      <h3>Recent User Activity</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Module</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Shameer</td>
              <td>Created new Policy</td>
              <td>Underwriting</td>
              <td>2026-01-12 10:30</td>
            </tr>

            <tr>
              <td>Joshua</td>
              <td>Reviewed Claim</td>
              <td>Claims</td>
              <td>2026-01-12 09:45</td>
            </tr>

            <tr>
              <td>Admin</td>
              <td>Added new user</td>
              <td>User Management</td>
              <td>2026-01-11 17:12</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AdminDashboard;
