import type { StripeSubscription } from "@/services/payments";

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
export const formatCentsToDollars=(cents: number): string =>{
  const dollars = (cents / 100).toFixed(2);
  return `$${dollars}`;
}
export const getSubscriptionDate = (
  subscription: StripeSubscription | null
): string | null => {
  if (!subscription) return null;

  const item = subscription.items.data[0];
  const currentPeriodEnd = item.current_period_end;

  // End date applies if trialing, active, or cancel requested
  if (
    subscription.status !== "active" &&
    subscription.status !== "trialing"
  ) {
    return null; // already ended
  }

  const date = new Date(currentPeriodEnd * 1000);

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();

  return `${day}-${month}-${year}`;
};


export const  shouldShowCancelButton =(subscription?: StripeSubscription): boolean => {
  
  return  subscription?.cancel_at_period_end === false;
}

export type SubscriptionStatus =
  | "none"
  | "inTrial"
  | "active"
  | "cancelRequested";

export const getSubscriptionStatus = (
  subscription: StripeSubscription | null | undefined,
  userProfile: any
): SubscriptionStatus => {
  // No subscription at all
  if (!subscription || subscription.message) {
    return userProfile?.trial_used === false ? "inTrial" : "none";
  }

  // Trialing
  if (subscription.status === "trialing") {
    return subscription.cancel_at_period_end
      ? "cancelRequested"
      : "inTrial";
  }

  // Active
  if (subscription.status === "active") {
    return subscription.cancel_at_period_end
      ? "cancelRequested"
      : "active";
  }

  // Fallback
  return "none";
};
