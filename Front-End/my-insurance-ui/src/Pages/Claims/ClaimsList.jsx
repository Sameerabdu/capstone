import React, { useState } from "react";
import "./claims.css";

const ClaimsList = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

 
  const claims = [
    {
      claimId: "CLM-1012",
      policyNo: "POL-55213",
      insuredName: "Rahul Sharma",
      dateOfLoss: "2025-02-10",
      amount: 45000,
      status: "Pending",
    },
    {
      claimId: "CLM-1004",
      policyNo: "POL-44102",
      insuredName: "Anita George",
      dateOfLoss: "2025-01-28",
      amount: 30000,
      status: "Approved",
    },
    {
      claimId: "CLM-0998",
      policyNo: "POL-88211",
      insuredName: "Karthik M",
      dateOfLoss: "2025-01-20",
      amount: 12000,
      status: "Rejected",
    }
  ];

  const filteritem  = statusFilter === "All" ? claims : claims.filter((p)=>p.status=== statusFilter)
  // Filter Logic
  const filteredClaims = filteritem.filter((values)=>Object.values(values).join("").toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="claims-list-page">

      <h2>All Claims</h2>

      {/* Filters */}
      <div className="filters-container">

        <input
          type="text"
          placeholder="Search by Claim ID, Policy No, Name..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

      </div>

      {/* Claims Table */}
      <table className="claims-table">
        <thead>
          <tr>
            <th>Claim ID</th>
            <th>Policy No</th>
            <th>Insured Name</th>
            <th>Date of Loss</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredClaims.map((c) => (
            <tr key={c.claimId}>
              <td>{c.claimId}</td>
              <td>{c.policyNo}</td>
              <td>{c.insuredName}</td>
              <td>{c.dateOfLoss}</td>
              <td>₹{c.amount}</td>

              <td>
                <span className={`status-badge ${c.status.toLowerCase()}`}>
                  {c.status}
                </span>
              </td>

              <td>
                <button
                  className="view-btn"
                  onClick={() => alert(`Open review page for ${c.claimId}`)}
                >
                  View / Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default ClaimsList;
