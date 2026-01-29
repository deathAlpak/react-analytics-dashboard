export const formatNumber = (value) => {
  if (typeof value !== "number") return value;
  return value.toLocaleString();
};

export const formatCurrency = (value) => {
  if (typeof value !== "number") return value;
  return `$${value.toLocaleString()}`;
};
