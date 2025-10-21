export const currencyFormat = (value: number | string) => {
  const amount = typeof value === "string" ? parseFloat(value) : value;
  return `$${amount.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  })}`;
};
// this formate the currency