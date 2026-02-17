import React, { useState, useEffect } from "react";
import api from "../../api/api";
import "../pages.css";

const TreatyList = () => {
  const [treaties, setTreaties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null); // ID of treaty being edited
  const [editForm, setEditForm] = useState({});

  // Load treaties from backend
  const loadTreaties = async () => {
    try {
      const res = await api.get("/reinsurance/treaties");
      setTreaties(res.data);
    } catch (err) {
      console.error("Failed to load treaties:", err);
      alert("Error loading treaties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTreaties();
  }, []);

  // Delete treaty
  const deleteTreaty = async (id) => {
    if (!window.confirm("Are you sure you want to delete this treaty?")) return;
    try {
      await api.delete(`/reinsurance/treaties/${id}`);
      setTreaties(treaties.filter((t) => t._id !== id));
      alert("Treaty deleted successfully");
    } catch (err) {
      console.error("Failed to delete treaty:", err);
      alert("Error deleting treaty");
    }
  };

  // Start editing
  const startEdit = (t) => {
    setEditingId(t._id);
    setEditForm({
      treatyName: t.treatyName || "",
      treatyType: t.treatyType || "",
      sharePercentage: t.sharePercentage || "",
      retentionLimit: t.retentionLimit || "",
      treatyLimit: t.treatyLimit || "",
      applicableLOBs: t.applicableLOBs?.join(", ") || "",
      effectiveFrom: t.effectiveFrom?.split("T")[0] || "",
      effectiveTo: t.effectiveTo?.split("T")[0] || "",
      status: t.status || "ACTIVE",
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  // Save changes
  const saveEdit = async (id) => {
    try {
      const payload = {
        ...editForm,
        sharePercentage: editForm.sharePercentage
          ? Number(editForm.sharePercentage)
          : undefined,
        retentionLimit: editForm.retentionLimit
          ? Number(editForm.retentionLimit)
          : undefined,
        treatyLimit: editForm.treatyLimit ? Number(editForm.treatyLimit) : undefined,
        applicableLOBs: editForm.applicableLOBs
          ? editForm.applicableLOBs.split(",").map((l) => l.trim())
          : [],
      };

      await api.put(`/reinsurance/treaties/${id}`, payload);

      alert("Treaty updated successfully");
      setEditingId(null);
      setEditForm({});
      loadTreaties(); // reload updated list
    } catch (err) {
      console.error("Failed to update treaty:", err);
      alert("Error updating treaty");
    }
  };

  if (loading) return <div className="page">Loading treaties...</div>;

  return (
    <div className="page">
      <h2>Treaty List</h2>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Treaty Name</th>
              <th>Type</th>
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
            {treaties.map((t) => (
              <tr key={t._id}>
                {editingId === t._id ? (
                  <>
                    <td>
                      <input
                        type="text"
                        name="treatyName"
                        value={editForm.treatyName}
                        onChange={handleChange}
                      />
                    </td>
                    <td>
                      <select
                        name="treatyType"
                        value={editForm.treatyType}
                        onChange={handleChange}
                      >
                        <option value="">Select Type</option>
                        <option value="QUOTA_SHARE">Quota Share</option>
                        <option value="SURPLUS">Surplus</option>
                      </select>
                    </td>
                    <td>
                      {editForm.treatyType === "QUOTA_SHARE" ? (
                        <input
                          type="number"
                          name="sharePercentage"
                          value={editForm.sharePercentage}
                          onChange={handleChange}
                        />
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      {editForm.treatyType === "SURPLUS" ? (
                        <input
                          type="number"
                          name="retentionLimit"
                          value={editForm.retentionLimit}
                          onChange={handleChange}
                        />
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      {editForm.treatyType === "SURPLUS" ? (
                        <input
                          type="number"
                          name="treatyLimit"
                          value={editForm.treatyLimit}
                          onChange={handleChange}
                        />
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <input
                        type="text"
                        name="applicableLOBs"
                        value={editForm.applicableLOBs}
                        onChange={handleChange}
                        placeholder="HEALTH, MOTOR"
                      />
                    </td>
                    <td>
                      <input
                        type="date"
                        name="effectiveFrom"
                        value={editForm.effectiveFrom}
                        onChange={handleChange}
                      />
                    </td>
                    <td>
                      <input
                        type="date"
                        name="effectiveTo"
                        value={editForm.effectiveTo}
                        onChange={handleChange}
                      />
                    </td>
                    <td>
                      <select name="status" value={editForm.status} onChange={handleChange}>
                        <option value="ACTIVE">Active</option>
                        <option value="EXPIRED">Expired</option>
                      </select>
                    </td>
                    <td>
                      <button className="btn-save" onClick={() => saveEdit(t._id)}>
                        Save
                      </button>
                      <button className="btn-cancel" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{t.treatyName}</td>
                    <td>{t.treatyType}</td>
                    <td>{t.sharePercentage || "-"}</td>
                    <td>{t.retentionLimit || "-"}</td>
                    <td>{t.treatyLimit || "-"}</td>
                    <td>{t.applicableLOBs?.join(", ")}</td>
                    <td>{t.effectiveFrom?.split("T")[0]}</td>
                    <td>{t.effectiveTo?.split("T")[0]}</td>
                    <td>{t.status}</td>
                    <td>
                      <button className="btn-edit" onClick={() => startEdit(t)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => deleteTreaty(t._id)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TreatyList;
