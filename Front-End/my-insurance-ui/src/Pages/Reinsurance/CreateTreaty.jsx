import React, { useState } from "react";
import "../pages.css";

const CreateTreaty = () => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    treatyName: "",
    treatyType: "",
    reinsurer: "",
    sharePercentage: "",
    retentionLimit: "",
    treatyLimit: "",
    lob: "",
    effectiveFrom: "",
    effectiveTo: "",
    status: "ACTIVE",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
            <select
              name="treatyType"
              value={form.treatyType}
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="QUOTA_SHARE">Quota Share</option>
              <option value="SURPLUS">Surplus</option>
              <option value="STOP_LOSS">Stop Loss</option>
            </select>
          </div>

          <div className="form-group">
            <label>Reinsurer Name</label>
            <input
              type="text"
              name="reinsurer"
              value={form.reinsurer}
              onChange={handleChange}
            />
          </div>

          <div className="form-buttons">
          <button className="btn-next" onClick={() => setStep(2)}>Next</button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="form">

          <div className="form-group">
            <label>Share Percentage (%)</label>
            <input
              type="number"
              name="sharePercentage"
              value={form.sharePercentage}
              onChange={handleChange}
            />
          </div>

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

          <div className="form-group">
            <label>Applicable LOB</label>
            <select
              name="lob"
              value={form.lob}
              onChange={handleChange}
            >
              <option value="">Select LOB</option>
              <option value="HEALTH">Health</option>
              <option value="MOTOR">Motor</option>
              <option value="PROPERTY">Property</option>
              <option value="LIFE">Life</option>
            </select>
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
            <button className="btn-draft">Save as Draft</button>
            <button className="btn-submit">Submit Treaty</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateTreaty;
