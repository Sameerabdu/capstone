
import mongoose from "mongoose";

const RiskAllocationSchema = new mongoose.Schema({
  policyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Policy",
    required: true,
  },

  allocations: [
    {
      reinsurerId: { type: mongoose.Schema.Types.ObjectId, ref: "Reinsurer" },
      treatyId: { type: mongoose.Schema.Types.ObjectId, ref: "Treaty" },
      allocatedPercentage: Number,
      allocatedAmount: Number,
    },
  ],

  retainedAmount: Number,
  calculatedAt: { type: Date, default: Date.now },
  calculatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("RiskAllocation", RiskAllocationSchema);
