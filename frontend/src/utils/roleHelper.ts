// utils/roleHelper.ts

export type UserRole = "ADMIN" | "ADVISOR" | "PARTNER";

/**
 * Get the current user role from localStorage
 * Returns ADMIN by default if no delegated access exists
 */
export const getUserRole = (): UserRole => {
  try {
    const delegatedAccess = localStorage.getItem("delegatedAccess");

    if (delegatedAccess) {
      const parsed = JSON.parse(delegatedAccess);
      const role = parsed?.currentRole;

      if (role === "ADVISOR" || role === "PARTNER") {
        return role;
      }
    }

    // Default to ADMIN if no valid guest role found

    return "ADMIN";
  } catch (error) {
    return "ADMIN";
  }
};

/**
 * Check if current user is in guest mode (ADVISOR or PARTNER)
 */
export const isGuestMode = (): boolean => {
  const role = getUserRole();
  const isGuest = role === "ADVISOR" || role === "PARTNER";
  return isGuest;
};

/**
 * Check if user has subscription access
 * Only ADMIN (not in guest mode) can access subscriptions
 */
export const hasSubscriptionAccess = (role?: UserRole): boolean => {
  const currentRole = role || getUserRole();
  const isGuest = isGuestMode();

  // Only ADMIN users who are NOT in guest mode can access subscriptions
  const hasAccess = currentRole === "ADMIN" && !isGuest;

  console.log(" Subscription access check:", {
    role: currentRole,
    isGuest,
    hasAccess,
  });

  return hasAccess;
};

/**
 * Check if user can manage members/invitations
 * Only ADMIN users can invite/manage members
 */
export const canManageMembers = (): boolean => {
  const role = getUserRole();
  const isGuest = isGuestMode();
  return role === "ADMIN" && !isGuest;
};

/**
 * Get role display name
 */
export const getRoleDisplayName = (role: UserRole): string => {
  const displayNames: Record<UserRole, string> = {
    ADMIN: "Administrator",
    ADVISOR: "Advisor",
    PARTNER: "Partner",
  };
  return displayNames[role] || role;
};

/**
 * Clear all role-related data from localStorage
 */
export const clearRoleData = (): void => {
  localStorage.removeItem("delegatedAccess");
  console.log("Role data cleared");
};
