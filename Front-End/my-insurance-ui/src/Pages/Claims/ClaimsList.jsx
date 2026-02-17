import React, { useEffect, useState } from "react";
import "./claims.css";
import api from "../../api/api"; // axios wrapper

const ClaimsList = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [claims, setClaims] = useState([]);
  const [mode, setMode] = useState("list"); // list | view | edit
  const [selectedClaim, setSelectedClaim] = useState(null);

  // ===========================================
  // LOAD CLAIMS
  // ===========================================
  const loadClaims = async () => {
    try {
      const res = await api.get("/claims");
      setClaims(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load claims");
    }
  };

  useEffect(() => {
    loadClaims();
  }, []);

  // ===========================================
  // OPEN VIEW SCREEN
  // ===========================================
  const openView = async (id) => {
    try {
      const res = await api.get(`/claims/${id}`);
      setSelectedClaim(res.data);
      setMode("view");
    } catch (e) {
      console.error(e);
      alert("Failed to load claim details");
    }
  };

  // ===========================================
  // OPEN EDIT SCREEN
  // ===========================================
  const openEdit = () => {
    setMode("edit");
  };

  // ===========================================
  // SAVE EDITED CLAIM
  // ===========================================
  const saveClaimEdit = async () => {
    try {
      const res = await api.put(`/claims/${selectedClaim._id}`, selectedClaim);
      alert("Claim updated successfully");

      setMode("view");
      loadClaims();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  // ===========================================
  // STATUS UPDATE
  // ===========================================
  const updateClaimStatus = async (status) => {
    try {
      await api.patch(`/claims/${selectedClaim._id}/status`, { status });

      alert(`Status updated → ${status}`);

      setMode("list");
      loadClaims();
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  // ===========================================
  // RENDER BUTTONS BASED ON STATUS
  // ===========================================
  const renderStatusActions = () => {
    if (!selectedClaim) return null;

    switch (selectedClaim.status) {
      case "SUBMITTED":
        return (
          <button
            className="primary-btn"
            onClick={() => updateClaimStatus("IN_REVIEW")}
          >
            Start Review
          </button>
        );

      case "IN_REVIEW":
        return (
          <>
            <button
              className="success-btn"
              onClick={() => updateClaimStatus("APPROVED")}
            >
              Approve
            </button>

            <button
              className="danger-btn"
              onClick={() => updateClaimStatus("REJECTED")}
            >
              Reject
            </button>
          </>
        );

      case "APPROVED":
        return (
          <button
            className="primary-btn"
            onClick={() => updateClaimStatus("SETTLED")}
          >
            Settle Claim
          </button>
        );

      case "REJECTED":
      case "SETTLED":
        return null;

      default:
        return null;
    }
  };

  // ===========================================
  // FILTER + SEARCH LOGIC
  // ===========================================
  const filtered = claims
    .filter((c) =>
      statusFilter === "All" ? true : c.status === statusFilter
    )
    .filter((c) =>
      JSON.stringify(c).toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="claims-list-page">
      <h2>All Claims</h2>

      {/* ======================= LIST SCREEN ======================= */}
      {mode === "list" && (
        <>
          {/* Filters */}
          <div className="filters-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search claim..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="SUBMITTED">SUBMITTED</option>
              <option value="IN_REVIEW">IN_REVIEW</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
              <option value="SETTLED">SETTLED</option>
            </select>
          </div>

          {/* Table */}
          <table className="claims-table">
            <thead>
              <tr>
                <th>Claim #</th>
                <th>Policy No</th>
                <th>Insured</th>
                <th>Date of Loss</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((c) => (
                <tr key={c._id}>
                  <td>{c.claimNumber}</td>
                  <td>{c.policyId?.policyNumber}</td>
                  <td>{c.policyId?.insuredName}</td>
                  <td>{c.incidentDate?.slice(0, 10)}</td>
                  <td>₹{c.claimAmount}</td>

                  <td>
                    <span className={`status-badge ${c.status.toLowerCase()}`}>
                      {c.status}
                    </span>
                  </td>

                  <td>
                    <button className="view-btn" onClick={() => openView(c._id)}>
                      View
                    </button>

                    {c.status !== "SETTLED" && (
                      <button
                        className="edit-btn"
                        onClick={() => openView(c._id)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ======================= VIEW SCREEN ======================= */}
      {mode === "view" && selectedClaim && (
        <div className="claim-view-box">
          <h3>Claim Details</h3>

          <pre>{JSON.stringify(selectedClaim, null, 2)}</pre>

          <div className="view-actions">
            {renderStatusActions()}

            {selectedClaim.status !== "SETTLED" &&
              selectedClaim.status !== "REJECTED" && (
                <button className="edit-btn" onClick={openEdit}>
                  Edit
                </button>
              )}

            <button
              className="btn-back"
              onClick={() => setMode("list")}
              style={{ marginLeft: 10 }}
            >
              Back
            </button>
          </div>
        </div>
      )}

      {/* ======================= EDIT SCREEN ======================= */}
      {mode === "edit" && selectedClaim && (
        <div className="claim-edit-box">
          <h3>Edit Claim</h3>

          <div className="form-group">
            <label>Claim Amount</label>
            <input
              type="number"
              value={selectedClaim.claimAmount}
              onChange={(e) =>
                setSelectedClaim({
                  ...selectedClaim,
                  claimAmount: e.target.value,
                })
              }
            />
          </div>

          <div className="form-group">
            <label>Remarks</label>
            <textarea
              value={selectedClaim.remarks}
              onChange={(e) =>
                setSelectedClaim({
                  ...selectedClaim,
                  remarks: e.target.value,
                })
              }
            />
          </div>

          <div className="edit-actions">
            <button className="btn-back" onClick={() => setMode("view")}>
              Cancel
            </button>

            <button className="btn-submit" onClick={saveClaimEdit}>
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimsList;
