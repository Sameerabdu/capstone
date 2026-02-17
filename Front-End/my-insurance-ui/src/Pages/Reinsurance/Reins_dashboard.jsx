import React from "react";
import "../pages.css";

const ReinsuranceDashboard = () => {
  return (
    <div className="page">
      <h2>Reinsurance Manager Dashboard</h2>

      {/* KPI Cards */}
      <div className="cards">
        <div className="card">
          <h4>Total Treaties</h4>
          <h2>12</h2>
        </div>

        <div className="card warning-card">
          <h4>Policies Exceeding Retention</h4>
          <h2>8</h2>
          <p className="small-text">Requires Reinsurance</p>
        </div>

        <div className="card">
          <h4>Total Exposure</h4>
          <h2>₹7.8 Cr</h2>
        </div>

        <div className="card">
          <h4>Claims Ratio</h4>
          <h2>22%</h2>
        </div>
      </div>

      {/* Reinsurer-wise Exposure Summary */}
      <h3>Reinsurer-wise Exposure</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Reinsurer</th>
              <th>Exposure (₹)</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Reinsurer A</td>
              <td>₹3,20,00,000</td>
            </tr>

            <tr>
              <td>Reinsurer B</td>
              <td>₹2,60,00,000</td>
            </tr>

            <tr>
              <td>Reinsurer C</td>
              <td>₹2,00,00,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Recent Allocated Policies */}
      <h3>Recent Allocated Policies</h3>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Policy No</th>
              <th>Insured Name</th>
              <th>LOB</th>
              <th>Sum Insured</th>
              <th>Allocated %</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>POL-001</td>
              <td>John Doe</td>
              <td>Health</td>
              <td>₹50,00,000</td>
              <td>40%</td>
            </tr>

            <tr>
              <td>POL-002</td>
              <td>ABC Industries</td>
              <td>Property</td>
              <td>₹1,20,00,000</td>
              <td>20%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReinsuranceDashboard;
