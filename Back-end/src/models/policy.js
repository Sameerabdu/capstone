// src/models/Policy.js
import mongoose from "mongoose";

const PolicySchema = new mongoose.Schema({
  policyNumber: { type: String, required: true, unique: true },
  insuredName: { type: String, required: true },
  insuredType: { type: String, enum: ["INDIVIDUAL", "CORPORATE"], required: true },
  lineOfBusiness: {
    type: String,
    enum: ["HEALTH", "MOTOR", "LIFE", "PROPERTY"],
    required: true,
  },
  sumInsured: { type: Number, required: true },
  premium: { type: Number, required: true },
  retentionLimit: { type: Number, default: 5000000 },

  status: {
    type: String,
    enum: ["DRAFT", "ACTIVE","PENDING_APPROVAL", "SUSPENDED", "EXPIRED"],
    default: "DRAFT",
  },

  effectiveFrom: Date,
  effectiveTo: Date,

  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
});

export default mongoose.model("Policy", PolicySchema);
