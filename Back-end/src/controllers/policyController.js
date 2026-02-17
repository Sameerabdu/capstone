
import policyService from "../services/policyService.js";

export const createPolicy = async (req, res) => {
  try {
    const policy = await policyService.create(req.body, req.user.id);
    res.json({ success: true, policy });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const listPolicies = async (req, res) => {
  const policies = await policyService.list();
  res.json(policies);
};

export const getPolicy = async (req, res) => {
  const policy = await policyService.get(req.params.id);
  if (!policy) return res.status(404).json({ msg: "Policy not found" });
  res.json(policy);
};

export const updatePolicy = async (req, res) => {
  const updated = await policyService.update(req.params.id, req.body);
  res.json(updated);
};

export const approvePolicy = async (req, res) => {
  try {
    const result = await policyService.approve(req.params.id, req.user.id);
    res.json({ msg: "Policy approved", ...result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
