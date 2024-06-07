export const calculateAverageLeadGen = (data: any[]) => {
  if (!data || data.length === 0) {
    return 0;
  }

  const totalLeadGen = data.reduce((sum, item) => sum + item.leadGen, 0);
  return totalLeadGen / data.length;
};
