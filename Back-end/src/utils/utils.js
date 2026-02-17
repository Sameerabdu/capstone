
export const generatePolicyNumber = () => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `POL-${date}-${rand}`;
};


//calculateExposure
export const calculateExposure = (sumInsured, retentionLimit) => {
  if (sumInsured <= retentionLimit) {
    return {
      retainedAmount: sumInsured,
      cededAmount: 0,
    };
  }

  return {
    retainedAmount: retentionLimit,
    cededAmount: sumInsured - retentionLimit,
  };
};


//generateClaimNumber.
export const generateClaimNumber = () => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `CLM-${date}-${rand}`;
};
