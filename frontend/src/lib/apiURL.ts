export const END_POINT = {
  auth: {
    login: "/auth/signin",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot-password",
    otpVerification: "/auth/invite-reset-password-otp",
    resetPassword: "/auth/reset-password",
    twoFA: "/auth/verify_2fa",
    get_account_roles: "/auth/switch_account",
    switch_account: "/auth/switch_account",
    members: "/auth/members",
    account_details: "/auth/switch_account",
  },
  user: {
    profile: "/profile/",
    change_Password: "/profile/change-password",
    budgetingTool: {
      summary: "/budget/summary",
      income: "/budget/incomes",
      expense: "/budget/expenses",
      importFromBank: "budget/integrate_bank",
    },
    payments: {
      getPlans: "/payments/get_config",
      getCustomerInfo: "/payments/customer",
      subscription: "/payments/subscription",
      previewSubscription: "/payments/preview",
      setupCard: "/payments/setup_card",
    },
    portfolio: {
      property: "/property",
    },
    scenarios: {
      addScenarios: "/scenarios",
      getScenarios: "/scenarios", // GET all scenarios
      calculate: (id: string) => `/scenarios/${id}/calculate`, // GET calculate scenario
      compare: "/scenarios/compare", // POST compare scenarios
      byId: (id: string) => `/scenarios/${id}`, // GET single scenario by ID
    },
    chat: {
      getMessages: "/chat/",
      getFirebaseToken: "/chat/firebase_token",
      sendMessage: "/chat/",
      getMessageById: (id: string) => `/chat/${id}`,
    },
  },
} as const;
