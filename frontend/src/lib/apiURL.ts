
export const END_POINT ={
    auth:{
        login:"/auth/signin",
        signup:"/auth/signup",
        forgotPassword:"/auth/forgot-password",
        otpVerification:"/auth/invite-reset-password-otp",
        resetPassword:"/auth/reset-password",
        twoFA:"/auth/verify_2fa",
        get_account_roles:"/auth/switch_account",
        switch_account:"/auth/switch_account",
        members:"/auth/members"
        
        
    },
    user:{
        profile:"/profile/",
        change_Password:"/profile/change-password",
        budgetingTool:{
            summary:"/budget/summary",
            income:"/budget/incomes",
            expense:"/budget/expenses",
            importFromBank:"budget/integrate_bank"

        },
        payments:{
            getPlans:"/payments/get_config",
            getCustomerInfo:"/payments/customer",
            subscription:"/payments/subscription",
            previewSubscription:"/payments/preview",
            setupCard:"/payments/setup_card",
        },
        portfolio:{
            property:"/property",
            
        }
        
    }
} as const