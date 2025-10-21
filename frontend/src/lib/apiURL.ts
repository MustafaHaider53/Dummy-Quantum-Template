export const END_POINT ={
    auth:{
        login:"/auth/signin",
        signup:"/auth/signup",
        forgotPassword:"/auth/forgot-password",
        otpVerification:"/auth/invite-reset-password-otp",
        resetPassword:"/auth/reset-password",
        twoFA:"/auth/verify_2fa",
        inviteUser:"/profile/invite-user",
        get_account_roles:"/auth/switch_account",
        switch_account:"/auth/switch_account",
        LinkedMembers:"/auth/members",
        
    },
    user:{
        profile:"/profile/",
        budgetingTool:{
            summary:"/budget/summary",
            income:"/budget/incomes",
            expense:"/budget/expenses"

        }
        
    }
} as const