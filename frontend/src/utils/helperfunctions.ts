export const currencyFormat = (value: number | string) => {
  const amount = typeof value === "string" ? parseFloat(value) : value;

  if (isNaN(amount)) return "$0";

  const absAmount = Math.abs(amount);

  if (absAmount >= 1_000_000_000_000) {
    // Trillions
    return `$${(amount / 1_000_000_000_000).toFixed(1)}T`;
  } else if (absAmount >= 1_000_000_000) {
    // Billions
    return `$${(amount / 1_000_000_000).toFixed(1)}B`;
  } else if (absAmount >= 1_000_000) {
    // Millions
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  } else if (absAmount >= 1_000) {
    // Thousands
    return `$${(amount / 1_000).toFixed(1)}K`;
  }

  // For numbers < 1000, no decimals
  return `$${amount.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  })}`;
};
