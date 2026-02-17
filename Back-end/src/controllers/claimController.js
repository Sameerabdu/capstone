
import claimService from "../services/claimService.js";

export const submitClaim = async (req, res) => {
  try {
    const claim = await claimService.submit(req.body, req.user.id);
    res.json({ success: true, claim });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const listClaims = async (req, res) => {
  const claims = await claimService.list();
  res.json(claims);
};

export const getClaim = async (req, res) => {
  const claim = await claimService.get(req.params.id);
  if (!claim) return res.status(404).json({ msg: "Claim not found" });
  res.json(claim);
};

export const updateClaim = async (req, res) => {
  const updated = await claimService.update(req.params.id, req.body);
  res.json(updated);
};

export const changeClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updatedClaim = await claimService.changeStatus(
      req.params.id,
      status,
      req.user.id
    );
    res.json({ msg: "Status updated", updatedClaim });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
