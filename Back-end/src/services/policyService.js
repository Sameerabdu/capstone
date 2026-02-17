// src/services/policyService.js
import Policy from "../models/policy.js";
import { generatePolicyNumber ,  calculateExposure  } from "../utils/utils.js";


export default {
  async create(data, userId) {
    const policyNumber = generatePolicyNumber();

    const policy = new Policy({
      ...data,
      policyNumber,
      createdBy: userId,
    });

    await policy.save();
    return policy;
  },

  async list() {
    return await Policy.find().sort({ createdAt: -1 });
  },

  async get(id) {
    return await Policy.findById(id);
  },

  async update(id, data) {
    data.updatedAt = new Date();
    return await Policy.findByIdAndUpdate(id, data, { new: true });
  },

  async approve(id, userId) {
    const policy = await Policy.findById(id);
    if (!policy) throw new Error("Policy not found");

    // Apply exposure calculation
    const exposure = calculateExposure(policy.sumInsured, policy.retentionLimit);

    policy.status = "ACTIVE";
    policy.approvedBy = userId;
    policy.effectiveFrom = new Date();
    policy.effectiveTo = new Date(Date.now() + 365 * 86400000); // 1 year
    policy.updatedAt = new Date();

    await policy.save();

    return { policy, exposure };
  },
};
