import React, { useState } from "react";
import "../pages.css";

const Policies = () => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const policies = [
    {
      number: "POL-101",
      insured: "Kannan Mills Pvt Ltd",
      type: "Fire",
      si: "₹75,00,000",
      premium: "₹35,000",
      status: "Active",
    },
    {
      number: "POL-102",
      insured: "Roy Hardware",
      type: "Marine",
      si: "₹1,50,00,000",
      premium: "₹92,000",
      status: "Draft",
    },
    {
      number: "POL-103",
      insured: "Suresh Enterprises",
      type: "Engineering",
      si: "₹2,20,00,000",
      premium: "₹1,10,000",
      status: "Pending Approval",
    },
  ];

  // Filter by Status
  const bystatus = statusFilter === "All" ? policies : policies.filter((p)=>p.status === statusFilter)
// search
const finalList = bystatus.filter((value)=>Object.values(value).join("").toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="page">
      <h2>Policies</h2>

      {/* Filters */}
      <div className="filters">

        {/* Search */}
        <input
          className="search-box"
          type="text"
          placeholder="Search policies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Status Filter */}
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Active</option>
          <option>Draft</option>
          <option>Pending Approval</option>
        </select>
      </div>

      {/* Policies Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Policy No</th>
              <th>Insured</th>
              <th>Type</th>
              <th>Coverage (SI)</th>
              <th>Premium</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {finalList.length > 0 ? (
              finalList.map((p) => (
                <tr key={p.number}>
                  <td>{p.number}</td>
                  <td>{p.insured}</td>
                  <td>{p.type}</td>
                  <td>{p.si}</td>
                  <td>{p.premium}</td>

                  <td>
                    <span className={`badge ${p.status.toLowerCase().replace(" ", "")}`}>
                      {p.status}
                    </span>
                  </td>

                  <td>
                    {p.status === "Draft" ? (
                      <button className="btn-edit">Edit</button>
                    ) : (
                      <button className="btn-view">View</button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                  No matching policies found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button>&lt;</button>
        <span>Page 1 of 1</span>
        <button>&gt;</button>
      </div>
    </div>
  );
};

export default Policies;
