
import Policy from "../models/policy.js";
import Treaty from "../models/treaty.js";
import RiskAllocation from "../models/riskAllocation.js"
import { allocateRisk } from "../reinsurance/engine.js";

export const allocateReinsurance = async (req, res) => {
  const { policyId } = req.params;

  const policy = await Policy.findById(policyId);
  if (!policy) return res.status(404).json({ msg: "Policy not found" });

  const treaties = await Treaty.find({
    status: "ACTIVE",
    applicableLOBs: { $in: [policy.lineOfBusiness] },
  });

  const result = allocateRisk(policy, treaties);

  const allocation = new RiskAllocation({
    policyId,
    allocations: result.allocations,
    retainedAmount: result.retainedAmount,
    calculatedBy: req.user.id,
  });

  await allocation.save();

  res.json({
    msg: "Reinsurance allocated",
    allocation,
  });
};

export const getAllocation = async (req, res) => {
  const { policyId } = req.params;
  const data = await RiskAllocation.findOne({ policyId })
    .populate("allocations.reinsurerId")
    .populate("allocations.treatyId");

  res.json(data);
};
