
import mongoose from "mongoose";

const TreatySchema = new mongoose.Schema({
  treatyName: { type: String, required: true },
  treatyType: { type: String, enum: ["QUOTA_SHARE", "SURPLUS"], required: true },

  reinsurerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Reinsurer",
    required: true,
  },

  sharePercentage: Number,      // For quota share
  retentionLimit: Number,       // For surplus
  treatyLimit: Number,          // Max ceded
  applicableLOBs: [String],

  effectiveFrom: Date,
  effectiveTo: Date,

  status: { type: String, enum: ["ACTIVE", "EXPIRED"], default: "ACTIVE" },

  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
});

export default mongoose.model("Treaty", TreatySchema);
