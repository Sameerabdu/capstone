// src/models/Claim.js
import mongoose from "mongoose";

const ClaimSchema = new mongoose.Schema({
  claimNumber: { type: String, required: true, unique: true },

  policyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Policy",
    required: true,
  },

  claimAmount: { type: Number, required: true },
  approvedAmount: Number,

  status: {
    type: String,
    enum: ["SUBMITTED", "IN_REVIEW", "APPROVED", "REJECTED", "SETTLED"],
    default: "SUBMITTED",
  },

  incidentDate: Date,
  reportedDate: { type: Date, default: Date.now },

  handledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  remarks: String,

  fraudFlag: { type: Boolean, default: false },

  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
});

export default mongoose.model("Claim", ClaimSchema);
