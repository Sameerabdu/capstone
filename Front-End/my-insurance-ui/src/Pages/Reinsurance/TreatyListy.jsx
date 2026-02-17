import React from "react";
import "../pages.css";

const TreatyList = () => {
  // Sample static data
  const treaties = [
    {
      treatyName: "Health Quota Share 2026",
      treatyType: "QUOTA_SHARE",
      reinsurer: "Reinsurer A",
      sharePercentage: 40,
      retentionLimit: "₹50,00,000",
      treatyLimit: "₹2,00,00,000",
      applicableLOBs: ["Health", "Motor"],
      effectiveFrom: "2026-01-01",
      effectiveTo: "2026-12-31",
      status: "ACTIVE",
    },
    {
      treatyName: "Property Surplus Treaty",
      treatyType: "SURPLUS",
      reinsurer: "Reinsurer B",
      sharePercentage: 30,
      retentionLimit: "₹1,00,00,000",
      treatyLimit: "₹5,00,00,000",
      applicableLOBs: ["Property"],
      effectiveFrom: "2026-01-15",
      effectiveTo: "2026-12-31",
      status: "ACTIVE",
    },
  ];

  return (
    <div className="page">
      <h2>Treaty List</h2>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Treaty Name</th>
              <th>Type</th>
              <th>Reinsurer</th>
              <th>Share %</th>
              <th>Retention Limit</th>
              <th>Treaty Limit</th>
              <th>LOBs</th>
              <th>Effective From</th>
              <th>Effective To</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {treaties.map((treaty, index) => (
              <tr key={index}>
                <td>{treaty.treatyName}</td>
                <td>{treaty.treatyType}</td>
                <td>{treaty.reinsurer}</td>
                <td>{treaty.sharePercentage}%</td>
                <td>{treaty.retentionLimit}</td>
                <td>{treaty.treatyLimit}</td>
                <td>{treaty.applicableLOBs.join(", ")}</td>
                <td>{treaty.effectiveFrom}</td>
                <td>{treaty.effectiveTo}</td>
                <td>{treaty.status}</td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button className="btn-view">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TreatyList;
