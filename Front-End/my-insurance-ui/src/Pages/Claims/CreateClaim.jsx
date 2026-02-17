import React, { useState } from "react";
import "./claims.css";

const CreateClaim = () => {
  const [step, setStep] = useState(1);

  // form state
  const [form, setForm] = useState({
    policyNumber: "",
    insuredName: "",
    lineOfBusiness: "",
    sumInsured: "",
    riskLocation: "",

    claimType: "",
    claimedAmount: "",
    lossDescription: "",
    dateOfLoss: "",
    timeOfLoss: "",
    lossLocation: "",
    causeOfLoss: "",
    documents: [],

    claimantName: "",
    relationship: "",
    contactNumber: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "documents") {
      setForm({ ...form, documents: files });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = () => {
    console.log("Submitting Claim:", form);
    alert("Claim submitted successfully! Status: PENDING");
    // Here you can call your API
  };

  return (
    <div className="create-claim-page">
      <h2>Create New Claim</h2>

      {/* Step Indicator */}
      <div className="steps">
        <div className={step === 1 ? "active-step" : ""}>Policy Info</div>
        <div className={step === 2 ? "active-step" : ""}>Claim Details</div>
        <div className={step === 3 ? "active-step" : ""}>Claimant Info</div>
        <div className={step === 4 ? "active-step" : ""}>Review & Submit</div>
      </div>

      {/* STEP 1 — Policy Info */}
      {step === 1 && (
        <div className="form">
          <div className="form-group">
            <label>Policy Number</label>
            <input
              type="text"
              name="policyNumber"
              value={form.policyNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Insured Name</label>
            <input
              type="text"
              name="insuredName"
              value={form.insuredName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Line of Business</label>
            <select name="lineOfBusiness" value={form.lineOfBusiness} onChange={handleChange}>
              <option value="">Select LOB</option>
              <option value="Health">Health</option>
              <option value="Motor">Motor</option>
              <option value="Life">Life</option>
              <option value="Property">Property</option>
            </select>
          </div>

          <div className="form-group">
            <label>Sum Insured</label>
            <input type="number" name="sumInsured" value={form.sumInsured} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Risk Location</label>
            <input type="text" name="riskLocation" value={form.riskLocation} onChange={handleChange} />
          </div>
          <div className="form-buttons">
          <button className="btn-next" onClick={() => setStep(2)}>Next</button>
          </div>
        </div>
      )}

      {/* STEP 2 — Claim Details */}
      {step === 2 && (
        <div className="form">
          <div className="form-group">
            <label>Claim Type</label>
            <select name="claimType" value={form.claimType} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="Accident">Accident</option>
              <option value="Hospitalization">Hospitalization</option>
              <option value="Theft">Theft</option>
              <option value="Fire">Fire</option>
              <option value="Natural Disaster">Natural Disaster</option>
            </select>
          </div>

          <div className="form-group">
            <label>Claimed Amount</label>
            <input type="number" name="claimedAmount" value={form.claimedAmount} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Loss Description</label>
            <textarea name="lossDescription" value={form.lossDescription} onChange={handleChange}></textarea>
          </div>

          <div className="form-group">
            <label>Date of Loss</label>
            <input type="date" name="dateOfLoss" value={form.dateOfLoss} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Time of Loss</label>
            <input type="time" name="timeOfLoss" value={form.timeOfLoss} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Loss Location</label>
            <input type="text" name="lossLocation" value={form.lossLocation} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Cause of Loss</label>
            <select name="causeOfLoss" value={form.causeOfLoss} onChange={handleChange}>
              <option value="">Select Cause</option>
              <option value="Accident">Accident</option>
              <option value="Theft">Theft</option>
              <option value="Fire">Fire</option>
              <option value="Natural Disaster">Natural Disaster</option>
              <option value="Illness">Illness</option>
              <option value="Death">Death</option>
            </select>
          </div>

          <div className="form-group">
            <label>Supporting Documents</label>
            <input type="file" name="documents" multiple onChange={handleChange} />
          </div>

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setStep(1)}>Back</button>
            <button className="btn-next" onClick={() => setStep(3)}>Next</button>
          </div>
        </div>
      )}

      {/* STEP 3 — Claimant Info */}
      {step === 3 && (
        <div className="form">
          <div className="form-group">
            <label>Claimant Name</label>
            <input type="text" name="claimantName" value={form.claimantName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Relationship to Insured</label>
            <input type="text" name="relationship" value={form.relationship} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Contact Number</label>
            <input type="text" name="contactNumber" value={form.contactNumber} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </div>

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setStep(2)}>Back</button>
            <button className="btn-next" onClick={() => setStep(4)}>Next</button>
          </div>
        </div>
      )}

      {/* STEP 4 — Review & Submit */}
      {step === 4 && (
        <div className="review">
          <h3>Review Claim Details</h3>
          <pre>{JSON.stringify(form, null, 2)}</pre>

          <div className="review-buttons">
            <button className="btn-back" onClick={() => setStep(3)}>Back</button>
            <button className="btn-submit" onClick={handleSubmit}>Submit Claim</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default CreateClaim;
