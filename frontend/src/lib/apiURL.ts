export const END_POINT ={
    auth:{
        login:"/auth/signin",
        signup:"/auth/signup",
        forgotPassword:"/auth/forgot-password",
        otpVerification:"/auth/invite-reset-password-otp",
        resetPassword:"/auth/reset-password",
        twoFA:"/auth/verify_2fa",
        inviteUser:"/profile/invite-user",
        
    },
    user:{
        profile:"/profile/",
        
    }
} as const