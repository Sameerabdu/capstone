import Claim from "../models/claims.js"
import { generateClaimNumber } from "../utils/utils.js";

// Simple fraud rule → large claims get flagged
const checkFraud = (amount) => amount > 5000000;

export default {
  async submit(data, userId) {
    const claimNumber = generateClaimNumber();
    const fraudFlag = checkFraud(data.claimAmount);

    const claim = new Claim({
      ...data,
      claimNumber,
      fraudFlag,
      handledBy: userId,
    });

    await claim.save();
    return claim;
  },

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
