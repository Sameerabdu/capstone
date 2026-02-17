import React, { useState, useEffect } from "react";
import "../pages.css";
import api from "../../api/api";



const Policies = () => {
  const [mode, setMode] = useState("list"); 
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [policies, setPolicies] = useState([]);

  const loadPolicies = async () => {
    try {
      const res = await api.get("/policy");
      console.log(res.data)
      setPolicies(res.data);
    } catch (err) {
      console.error("Failed to load", err);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const approvePolicy = async (id) => {
    try {
      await api.post(`/policy/${id}/approve`);
      alert("Policy approved");
      loadPolicies();
    } catch (err) {
      alert("Approval failed");
    }
  };

  // -------- FILTER + SEARCH ----------
  const filtered = (policies || []).filter((p) => {
    const statusMatch =
      statusFilter === "All" || p.status === statusFilter;
    const searchMatch = Object.values(p)
      .join("")
      .toLowerCase()
      .includes(search.toLowerCase());
    return statusMatch && searchMatch;
  });

  // ---------- EDIT SUBMIT ----------
  const updatePolicy = async () => {
    try {
      await api.put(`/policy/${selectedPolicy._id}`, selectedPolicy);
      alert("Policy updated");
      setMode("list");
      loadPolicies();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="page">
      <h2>Policies</h2>

      {mode === "list" && (
        <>
          {/* Filters */}
          <div className="filters">
            <input
              className="search-box"
              type="text"
              placeholder="Search policies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>DRAFT</option>
              <option>PENDING_APPROVAL</option>
              <option>ACTIVE</option>
              <option>EXPIRED</option>
            </select>
          </div>

          {/* Table */}
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Policy No</th>
                  <th>Insured</th>
                  <th>LOB</th>
                  <th>Sum Insured</th>
                  <th>Premium</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((p) => (
                    <tr key={p._id}>
                      <td>{p.policyNumber}</td>
                      <td>{p.insuredName}</td>
                      <td>{p.lineOfBusiness}</td>
                      <td>{p.sumInsured}</td>
                      <td>{p.premium}</td>

                      <td>
                        <span className={`badge ${p.status.toLowerCase()}`}>
                          {p.status}
                        </span>
                      </td>

                      <td>
                        {/* VIEW */}
<button
  className="btn-view"
  onClick={() => {
    setSelectedPolicy(p);
    setMode("view");
  }}
>
  View
</button>

{/* EDIT (No Edit if Active) */}
{p.status !== "ACTIVE" && (
  <button
    className="btn-edit"
    onClick={() => {
      setSelectedPolicy({ ...p });
      setMode("edit");
    }}
  >
    Edit
  </button>
)}

                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: 20 }}>
                      No policies found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* -------------------- VIEW SCREEN -------------------- */}
      {mode === "view" && selectedPolicy && (
  <div className="form">
    <h3>View Policy</h3>

    <pre>{JSON.stringify(selectedPolicy, null, 2)}</pre>

    <div className="form-buttons">

    
      <button className="btn-back" onClick={() => setMode("list")}>
        Back
      </button>

      {/* SHOW APPROVE ONLY IF PENDING */}
      {selectedPolicy.status === "PENDING_APPROVAL" && (
        <button
          className="btn-approve"
          onClick={() => approvePolicy(selectedPolicy._id)}
        >
          Approve
        </button>
      )}

    </div>
  </div>
)}


      {/* -------------------- EDIT SCREEN -------------------- */}
      {mode === "edit" && selectedPolicy && (
  <div className="form">
    <h3>Edit Policy</h3>

    {/* Policy Number - readonly */}
    <div className="form-group">
      <label>Policy Number</label>
      <input type="text" value={selectedPolicy.policyNumber} disabled />
    </div>

    {/* Insured Name */}
    <div className="form-group">
      <label>Insured Name</label>
      <input
        type="text"
        value={selectedPolicy.insuredName}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, insuredName: e.target.value })
        }
      />
    </div>

    {/* Insured Type */}
    <div className="form-group">
      <label>Insured Type</label>
      <select
        value={selectedPolicy.insuredType}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, insuredType: e.target.value })
        }
      >
        <option value="INDIVIDUAL">Individual</option>
        <option value="CORPORATE">Corporate</option>
      </select>
    </div>

    {/* LOB */}
    <div className="form-group">
      <label>Line of Business</label>
      <select
        value={selectedPolicy.lineOfBusiness}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, lineOfBusiness: e.target.value })
        }
      >
        <option value="HEALTH">Health</option>
        <option value="MOTOR">Motor</option>
        <option value="LIFE">Life</option>
        <option value="PROPERTY">Property</option>
      </select>
    </div>

    {/* Sum Insured */}
    <div className="form-group">
      <label>Sum Insured</label>
      <input
        type="number"
        value={selectedPolicy.sumInsured}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, sumInsured: e.target.value })
        }
      />
    </div>

    {/* Premium */}
    <div className="form-group">
      <label>Premium</label>
      <input
        type="number"
        value={selectedPolicy.premium}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, premium: e.target.value })
        }
      />
    </div>

    {/* Retention Limit */}
    <div className="form-group">
      <label>Retention Limit</label>
      <input
        type="number"
        value={selectedPolicy.retentionLimit}
        onChange={(e) =>
          setSelectedPolicy({
            ...selectedPolicy,
            retentionLimit: e.target.value,
          })
        }
      />
    </div>

    {/* Deductible */}
    <div className="form-group">
      <label>Deductible</label>
      <input
        type="number"
        value={selectedPolicy.deductible || ""}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, deductible: e.target.value })
        }
      />
    </div>

    {/* Dates */}
    <div className="form-group">
      <label>Start Date</label>
      <input
        type="date"
        value={selectedPolicy.startDate?.slice(0, 10) || ""}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, startDate: e.target.value })
        }
      />
    </div>

    <div className="form-group">
      <label>End Date</label>
      <input
        type="date"
        value={selectedPolicy.endDate?.slice(0, 10) || ""}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, endDate: e.target.value })
        }
      />
    </div>

    {/* Risk Location */}
    <div className="form-group">
      <label>Risk Location</label>
      <input
        type="text"
        value={selectedPolicy.riskLocation || ""}
        onChange={(e) =>
          setSelectedPolicy({ ...selectedPolicy, riskLocation: e.target.value })
        }
      />
    </div>

    {/* LOB-Specific Fields */}
    {selectedPolicy.lineOfBusiness === "HEALTH" && (
      <div className="form-group">
        <label>Age</label>
        <input
          type="number"
          value={selectedPolicy.age || ""}
          onChange={(e) =>
            setSelectedPolicy({ ...selectedPolicy, age: e.target.value })
          }
        />
      </div>
    )}

    {selectedPolicy.lineOfBusiness === "MOTOR" && (
      <div className="form-group">
        <label>Vehicle Number</label>
        <input
          type="text"
          value={selectedPolicy.vehicleNumber || ""}
          onChange={(e) =>
            setSelectedPolicy({
              ...selectedPolicy,
              vehicleNumber: e.target.value,
            })
          }
        />
      </div>
    )}

    {selectedPolicy.lineOfBusiness === "PROPERTY" && (
      <div className="form-group">
        <label>Property Location</label>
        <input
          type="text"
          value={selectedPolicy.propertyLocation || ""}
          onChange={(e) =>
            setSelectedPolicy({
              ...selectedPolicy,
              propertyLocation: e.target.value,
            })
          }
        />
      </div>
    )}

    {/* Buttons */}
    <div className="form-buttons">
      <button className="btn-back" onClick={() => setMode("list")}>
        Back
      </button>

      <button className="btn-submit" onClick={updatePolicy}>
        Update Policy
      </button>
    </div>
  </div>
)}

    </div>
  );
};

export default Policies;
