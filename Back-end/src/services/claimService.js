import Claim from "../models/claims.js"
import Policy from "../models/policy.js";
import { generateClaimNumber } from "../utils/utils.js";

// Simple fraud rule → large claims get flagged
const checkFraud = (amount) => amount > 5000000;

export default {
  async submit(data, userId) {
  let policyId = data.policyId;

  // If policyNumber is sent, convert it to policyId
  if (!policyId && data.policyNumber) {
    const policy = await Policy.findOne({ policyNumber: data.policyNumber });
    if (!policy) throw new Error("Invalid policy number");
    policyId = policy._id;
  }

  if (!policyId) {
    throw new Error("policyId or policyNumber is required");
  }

  const claimNumber = generateClaimNumber();
  const fraudFlag = checkFraud(data.claimAmount);

  const claim = new Claim({
    ...data,
    policyId,          
    claimNumber,
    fraudFlag,
    handledBy: userId,
  });

  await claim.save();
  return claim;
}
,

  async list() {
    return await Claim.find().populate("policyId");
  },

  async get(id) {
    return await Claim.findById(id).populate("policyId");
  },

  async update(id, data) {
    data.updatedAt = new Date();
    return await Claim.findByIdAndUpdate(id, data, { new: true });
  },

  async changeStatus(id, status, userId) {
    const claim = await Claim.findById(id);
    if (!claim) throw new Error("Claim not found");

    claim.status = status;
    claim.updatedAt = new Date();
    claim.handledBy = userId;

    // Settlement logic
    if (status === "APPROVED") {
      claim.approvedAmount = claim.claimAmount;
    }

    if (status === "SETTLED") {
      claim.approvedAmount = claim.approvedAmount || claim.claimAmount;
    }

    await claim.save();
    return claim;
  },
};
