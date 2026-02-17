import React, { useState } from "react";
import "../pages.css";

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

    // LOB-specific fields
    age: "",
    vehicleNumber: "",
    propertyLocation: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="page">
      <h2>Create New Policy</h2>

      {/* -------- STEP INDICATOR -------- */}
      <div className="steps">
        <div className={step === 1 ? "active-step" : ""}>General Info</div>
        <div className={step === 2 ? "active-step" : ""}>Coverage</div>
        <div className={step === 3 ? "active-step" : ""}>Review</div>
      </div>

    

      {step === 1 && (
        <div className="form">

          {/* Insured Name */}
          <div className="form-group">
            <label>Insured Name</label>
            <input
              type="text"
              name="insuredName"
              value={form.insuredName}
              onChange={handleChange}
            />
          </div>

          {/* Insured Type */}
          <div className="form-group">
            <label>Insured Type</label>
            <select
              name="insuredType"
              value={form.insuredType}
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="INDIVIDUAL">Individual</option>
              <option value="CORPORATE">Corporate</option>
            </select>
          </div>

          {/* Line of Business */}
          <div className="form-group">
            <label>Line of Business (Policy Type)</label>
            <select
              name="lineOfBusiness"
              value={form.lineOfBusiness}
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="HEALTH">Health</option>
              <option value="MOTOR">Motor</option>
              <option value="LIFE">Life</option>
              <option value="PROPERTY">Property</option>
            </select>
          </div>

          {/* Risk Category */}
          <div className="form-group">
            <label>Risk Category</label>
            <select
              name="riskCategory"
              value={form.riskCategory}
              onChange={handleChange}
            >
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

          <button className="btn-next" onClick={() => setStep(2)}>
            Next
          </button>
        </div>
      )}

     

      {step === 2 && (
        <div className="form">
          <div className="form-group">
            <label>Sum Insured (SI)</label>
            <input type="number" name="sumInsured" onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Premium Amount</label>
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

          {/* --------- LOB-SPECIFIC FIELDS --------- */}

          {form.lineOfBusiness === "HEALTH" && (
            <>
              <div className="form-group">
                <label>Age</label>
                <input type="number" name="age" onChange={handleChange} />
              </div>
            </>
          )}

          {form.lineOfBusiness === "MOTOR" && (
            <>
              <div className="form-group">
                <label>Vehicle Number</label>
                <input
                  type="text"
                  name="vehicleNumber"
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {form.lineOfBusiness === "PROPERTY" && (
            <>
              <div className="form-group">
                <label>Property Location</label>
                <input
                  type="text"
                  name="propertyLocation"
                  onChange={handleChange}
                />
              </div>
            </>
          )}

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



      {step === 3 && (
        <div className="review">
          <h3>Review Policy Details</h3>

          <pre>{JSON.stringify(form, null, 2)}</pre>

          <div className="review-buttons">
            <button className="btn-back" onClick={() => setStep(2)}>
              Back
            </button>
            <button className="btn-draft">Save as Draft</button>
            <button className="btn-submit">Submit for Approval</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePolicy;
