import React from "react";
import "./claims.css";

const ClaimsDashboard = () => {
  return (
    <div className="claims-dashboard">

      <h2>Claims Dashboard</h2>

      {/* Summary Cards */}
      <div className="cards-row">

        <div className="card">
          <h3>Pending Claims</h3>
          <p className="count pending">12</p>
        </div>

        <div className="card">
          <h3>Approved Claims</h3>
          <p className="count approved">28</p>
        </div>

        <div className="card">
          <h3>Rejected Claims</h3>
          <p className="count rejected">6</p>
        </div>

        <div className="card">
          <h3>Total Claims</h3>
          <p className="count total">46</p>
        </div>

      </div>

      {/* Recent Claims Table */}
      <div className="table-container">
        <h3>Recent Claims</h3>

        <table className="claims-table">
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Policy No</th>
              <th>Insured Name</th>
              <th>Loss Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>CLM-1012</td>
              <td>POL-55213</td>
              <td>Rahul Sharma</td>
              <td>2025-02-10</td>
              <td>₹45,000</td>
              <td><span className="status pending">Pending</span></td>
            </tr>

            <tr>
              <td>CLM-1004</td>
              <td>POL-44102</td>
              <td>Anita George</td>
              <td>2025-01-28</td>
              <td>₹30,000</td>
              <td><span className="status approved">Approved</span></td>
            </tr>

            <tr>
              <td>CLM-0998</td>
              <td>POL-88211</td>
              <td>Karthik M</td>
              <td>2025-01-20</td>
              <td>₹12,000</td>
              <td><span className="status rejected">Rejected</span></td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ClaimsDashboard;
