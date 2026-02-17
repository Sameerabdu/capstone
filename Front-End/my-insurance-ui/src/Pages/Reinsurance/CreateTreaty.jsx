import React, { useState, useEffect } from "react";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import "../pages.css";

const CreateTreaty = () => {
    const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [reinsurers, setReinsurers] = useState([]);

  const [form, setForm] = useState({
    treatyName: "",
    treatyType: "",
    reinsurerCode: "",
    sharePercentage: "",
    retentionLimit: "",
    treatyLimit: "",
    applicableLOBs: [],
    effectiveFrom: "",
    effectiveTo: "",
    status: "ACTIVE",
  });
  




  // Load reinsurers from backend
  const loadReinsurers = async () => {
    try {
      const res = await api.get("/admin/reinsurer");
      setReinsurers(res.data);
    } catch (err) {
      console.error("Failed to load reinsurers", err);
    }
  };

  useEffect(() => {
    loadReinsurers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // LOB as multiple comma separated → array
    if (name === "applicableLOBs") {
      setForm({ ...form, applicableLOBs: value.split(",") });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const submitTreaty = async () => {
    try {
      await api.post("/reinsurance/treaties", form);
      alert("Treaty created successfully!");
       navigate("/reinsurance/treaties");
    } catch (err) {
      console.error("Create treaty failed", err);
      alert("Error: " + err.response?.data?.msg || "Failed to create treaty");
    }
  };

  return (
    <div className="page">
      <h2>Create Treaty</h2>

      {/* Step Indicator */}
      <div className="steps">
        <div className={step === 1 ? "active-step" : ""}>Basic Info</div>
        <div className={step === 2 ? "active-step" : ""}>Coverage</div>
        <div className={step === 3 ? "active-step" : ""}>Review</div>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="form">
          <div className="form-group">
            <label>Treaty Name</label>
            <input
              type="text"
              name="treatyName"
              value={form.treatyName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Treaty Type</label>
            <select name="treatyType" value={form.treatyType} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="QUOTA_SHARE">Quota Share</option>
              <option value="SURPLUS">Surplus</option>
            </select>
          </div>

          <div className="form-group">
            <label>Reinsurer</label>
            <select name="reinsurerCode" value={form.reinsurerCode} onChange={handleChange}>
              <option value="">Select Reinsurer</option>
              {reinsurers.map((r) => (
                <option key={r._id} value={r.code}>
                  {r.name} ({r.code})
                </option>
              ))}
            </select>
          </div>

          <div className="form-buttons">
            <button className="btn-next" onClick={() => setStep(2)}>
              Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="form">
          {form.treatyType === "QUOTA_SHARE" && (
            <div className="form-group">
              <label>Share Percentage (%)</label>
              <input
                type="number"
                name="sharePercentage"
                value={form.sharePercentage}
                onChange={handleChange}
              />
            </div>
          )}

          {form.treatyType === "SURPLUS" && (
            <>
              <div className="form-group">
                <label>Retention Limit</label>
                <input
                  type="number"
                  name="retentionLimit"
                  value={form.retentionLimit}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Treaty Limit</label>
                <input
                  type="number"
                  name="treatyLimit"
                  value={form.treatyLimit}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Applicable LOB (comma separated)</label>
            <input
              type="text"
              name="applicableLOBs"
              placeholder="HEALTH, MOTOR"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Effective From</label>
            <input
              type="date"
              name="effectiveFrom"
              value={form.effectiveFrom}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Effective To</label>
            <input
              type="date"
              name="effectiveTo"
              value={form.effectiveTo}
              onChange={handleChange}
            />
          </div>

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setStep(1)}>
              Back
            </button>

            <button className="btn-next" onClick={() => setStep(3)}>
              Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 — REVIEW */}
      {step === 3 && (
        <div className="review">
          <h3>Review Treaty Details</h3>
          <pre>{JSON.stringify(form, null, 2)}</pre>

          <div className="review-buttons">
            <button className="btn-back" onClick={() => setStep(2)}>
              Back
            </button>
            <button className="btn-submit" onClick={submitTreaty}>
              Submit Treaty
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateTreaty;
