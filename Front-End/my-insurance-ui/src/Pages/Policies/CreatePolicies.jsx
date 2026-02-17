import React, { useState } from "react";
import axios from "axios";
import "../pages.css";
import api from "../../api/api";



const CreatePolicy = () => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    insuredName: "",
    insuredType: "",
    lineOfBusiness: "",
    riskCategory: "",
    sumInsured: "",
    premium: "",
    retentionLimit: "",
    deductible: "",
    startDate: "",
    endDate: "",
    riskLocation: "",

    age: "",
    vehicleNumber: "",
    propertyLocation: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const createPolicy = async (status) => {
    try {
      const payload = {
        insuredName: form.insuredName,
        insuredType: form.insuredType,
        lineOfBusiness: form.lineOfBusiness,
        riskCategory: form.riskCategory,
        sumInsured: Number(form.sumInsured),
        premium: Number(form.premium),
        retentionLimit: Number(form.retentionLimit),
        deductible: Number(form.deductible),
        startDate: form.startDate,
        endDate: form.endDate,
        riskLocation: form.riskLocation,

        age: form.age || null,
        vehicleNumber: form.vehicleNumber || null,
        propertyLocation: form.propertyLocation || null,

        status: status, 
      };

      await api.post("/policy", payload);

      alert(`Policy ${status === "DRAFT" ? "saved as Draft" : "submitted for Approval"}`);

      setForm({
        insuredName: "",
        insuredType: "",
        lineOfBusiness: "",
        riskCategory: "",
        sumInsured: "",
        premium: "",
        retentionLimit: "",
        deductible: "",
        startDate: "",
        endDate: "",
        riskLocation: "",
        age: "",
        vehicleNumber: "",
        propertyLocation: "",
      });

      setStep(1);
    } catch (error) {
      console.error("Policy creation error:", error);
      alert("Policy creation failed");
    }
  };

  return (
    <div className="page">
      <h2>Create New Policy</h2>

      {/* Steps */}
      <div className="steps">
        <div className={step === 1 ? "active-step" : ""}>General Info</div>
        <div className={step === 2 ? "active-step" : ""}>Coverage</div>
        <div className={step === 3 ? "active-step" : ""}>Review</div>
      </div>

      {/* ---------------- STEP 1 ---------------- */}
      {step === 1 && (
        <div className="form">
          <div className="form-group">
            <label>Insured Name</label>
            <input type="text" name="insuredName" value={form.insuredName} onChange={handleChange}/>
          </div>

          <div className="form-group">
            <label>Insured Type</label>
            <select name="insuredType" value={form.insuredType} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="INDIVIDUAL">Individual</option>
              <option value="CORPORATE">Corporate</option>
            </select>
          </div>

          <div className="form-group">
            <label>Line of Business</label>
            <select name="lineOfBusiness" value={form.lineOfBusiness} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="HEALTH">Health</option>
              <option value="MOTOR">Motor</option>
              <option value="LIFE">Life</option>
              <option value="PROPERTY">Property</option>
            </select>
          </div>

          <div className="form-group">
            <label>Risk Category</label>
            <select name="riskCategory" value={form.riskCategory} onChange={handleChange}>
              <option value="">Select Risk</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          {/* Dates */}
          <div className="form-group">
            <label>Start Date</label>
            <input type="date" name="startDate" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input type="date" name="endDate" onChange={handleChange} />
          </div>

          <button className="btn-next" onClick={() => setStep(2)}>Next</button>
        </div>
      )}

      {/* ---------------- STEP 2 ---------------- */}
      {step === 2 && (
        <div className="form">
          <div className="form-group">
            <label>Sum Insured</label>
            <input type="number" name="sumInsured" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Premium</label>
            <input type="number" name="premium" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Retention Limit</label>
            <input type="number" name="retentionLimit" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Deductible</label>
            <input type="number" name="deductible" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Risk Location</label>
            <input type="text" name="riskLocation" onChange={handleChange} />
          </div>

          {/* LOB SPECIFIC */}
          {form.lineOfBusiness === "HEALTH" && (
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" onChange={handleChange} />
            </div>
          )}

          {form.lineOfBusiness === "MOTOR" && (
            <div className="form-group">
              <label>Vehicle Number</label>
              <input type="text" name="vehicleNumber" onChange={handleChange} />
            </div>
          )}

          {form.lineOfBusiness === "PROPERTY" && (
            <div className="form-group">
              <label>Property Location</label>
              <input type="text" name="propertyLocation" onChange={handleChange} />
            </div>
          )}

          <div className="form-buttons">
            <button className="btn-back" onClick={() => setStep(1)}>Back</button>
            <button className="btn-next" onClick={() => setStep(3)}>Next</button>
          </div>
        </div>
      )}

      {/* ---------------- STEP 3 ---------------- */}
      {step === 3 && (
        <div className="review">
          <h3>Review Policy Details</h3>

          <pre>{JSON.stringify(form, null, 2)}</pre>

          <div className="review-buttons">
            <button className="btn-back" onClick={() => setStep(2)}>Back</button>

            <button className="btn-draft" onClick={() => createPolicy("DRAFT")}>
              Save as Draft
            </button>

            <button className="btn-submit" onClick={() => createPolicy("PENDING_APPROVAL")}>
              Submit for Approval
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePolicy;
