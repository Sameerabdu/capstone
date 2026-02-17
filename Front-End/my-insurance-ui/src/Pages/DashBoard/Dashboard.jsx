import React from "react";
import "../pages.css";

const Dashboard = () => {
  return (
    <div className="page">
      <h2>Underwriter Dashboard</h2>

      {/* KPI Cards */}
      <div className="cards">
        <div className="card">
          <h4>Total Policies</h4>
          <h2>120</h2>
        </div>

        <div className="card">
          <h4>Active Policies</h4>
          <h2>85</h2>
        </div>

        <div className="card warning-card">
          <h4>Retention Breach</h4>
          <h2>3</h2>
          <p className="small-text">Requires Reinsurance</p>
        </div>

        <div className="card">
          <h4>Total Exposure</h4>
          <h2>₹12.4 Cr</h2>
        </div>
      </div>

      {/* Workflow Summary */}
      <h3>Policy Workflow Summary</h3>
      <div className="workflow-box">
        <div><span className="dot draft"></span> Draft (15)</div>
        <div><span className="dot pending"></span> Pending Approval (10)</div>
        <div><span className="dot active"></span> Active (85)</div>
        <div><span className="dot suspended"></span> Suspended (5)</div>
      </div>

      {/* Recent Policies */}
      <h3>Recent Policies</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Policy No</th>
              <th>Insured Name</th>
              <th>LOB</th>
              <th>Status</th>
              <th>Sum Insured</th>
              <th>Effective Date</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>POL-001</td>
              <td>John Doe</td>
              <td>Health</td>
              <td>Active</td>
              <td>₹50,00,000</td>
              <td>2026-01-10</td>
            </tr>

            <tr>
              <td>POL-002</td>
              <td>ABC Industries</td>
              <td>Property</td>
              <td>Draft</td>
              <td>₹1,20,00,000</td>
              <td>2026-01-11</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Policies Expiring Soon */}
      <h3>Policies Expiring Soon</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Policy No</th>
              <th>Insured Name</th>
              <th>Expiry Date</th>
              <th>Sum Insured</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>POL-090</td>
              <td>Kings Logistics</td>
              <td>2026-02-02</td>
              <td>₹80,00,000</td>
            </tr>

            <tr>
              <td>POL-091</td>
              <td>Meenakshi Traders</td>
              <td>2026-02-05</td>
              <td>₹45,00,000</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;
