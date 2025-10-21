export const currencyFormat = (value: number | string) => {
  const amount = typeof value === "string" ? parseFloat(value) : value;

  if (isNaN(amount)) return "$0";

  if (Math.abs(amount) >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(2)}M`;
  } else if (Math.abs(amount) >= 1_000) {
    return `$${(amount / 1_000).toFixed(2)}K`;
  }

  // For numbers < 1000, no decimals
  return `$${amount.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  })}`;
};
// this formate the currency