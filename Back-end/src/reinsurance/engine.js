// Quota share allocation
export const applyQuotaShare = (policy, treaties) => {
  const sumInsured = policy.sumInsured;

  let allocations = [];
  let totalCeded = 0;

  treaties.forEach((t) => {
    const ceded = (sumInsured * t.sharePercentage) / 100;

    allocations.push({
      treatyId: t._id,
      reinsurerId: t.reinsurerId,
      allocatedPercentage: t.sharePercentage,
      allocatedAmount: ceded,
    });

    totalCeded += ceded;
  });

  return {
    allocations,
    retainedAmount: sumInsured - totalCeded,
  };
};

// Surplus allocation
export const applySurplus = (policy, treaties) => {
  const sumInsured = policy.sumInsured;

  let allocations = [];
  let totalCeded = 0;

  treaties.forEach((t) => {
    const surplusPortion = Math.max(0, sumInsured - t.retentionLimit);
    const ceded = Math.min(surplusPortion, t.treatyLimit);

    const percentage = (ceded / sumInsured) * 100;

    allocations.push({
      treatyId: t._id,
      reinsurerId: t.reinsurerId,
      allocatedPercentage: percentage.toFixed(2),
      allocatedAmount: ceded,
    });

    totalCeded += ceded;
  });

  return {
    allocations,
    retainedAmount: sumInsured - totalCeded,
  };
};

// Auto-detect treaty type
export const allocateRisk = (policy, treaties) => {
  const quotaTreaties = treaties.filter((t) => t.treatyType === "QUOTA_SHARE");
  const surplusTreaties = treaties.filter((t) => t.treatyType === "SURPLUS");

  let finalAllocations = { allocations: [], retainedAmount: policy.sumInsured };

  if (quotaTreaties.length > 0) {
    finalAllocations = applyQuotaShare(policy, quotaTreaties);
  }

  if (surplusTreaties.length > 0) {
    const surplusAlloc = applySurplus(policy, surplusTreaties);

    finalAllocations.allocations.push(...surplusAlloc.allocations);
    finalAllocations.retainedAmount = surplusAlloc.retainedAmount;
  }

  return finalAllocations;
};
