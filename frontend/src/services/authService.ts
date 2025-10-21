import { END_POINT } from '@/lib/apiURL';
import apiInvoker from '@/lib/apiInvoker';

interface signinType{
    email:string;
    password:string;
}
interface loginResponse {
  message:string;
  user_id:string;
  expires_in:number;
  
}
export const login = (payload:signinType) => {
  return apiInvoker<loginResponse>(END_POINT.auth.login, "POST", payload)
}
interface signupPayload {
  email: string;
  password: string;  
  phone_number: string;
  first_name: null;
  last_name: null;
}
interface signupResponse {
  message:string;
    user_id: string;
    tenant_i: string;
    group:string;
    phone_numbe: string;
    first_name: string;
    last_name: string;
    email: string 
}
export const signup = (payload:signupPayload) => {
  return apiInvoker<signupResponse>(END_POINT.auth.signup,"POST",payload)
}


interface forgotPasswordType {
  email:string;
}
export const forgotPassword = (payload:forgotPasswordType) => {
  return apiInvoker<{detail:string}>(END_POINT.auth.forgotPassword,"POST",payload)
}


interface otpVerificationPayload {
  otp:string;
}

export const otpVerification= (payload:otpVerificationPayload) =>{
return apiInvoker<{detail:string}>(END_POINT.auth.otpVerification,"POST",payload)
}


interface resetPasswordPayload{
  verification_code:string;
  password:string
}
export const resetpassword= (payload:resetPasswordPayload) => {
  return apiInvoker<{message:string}>(END_POINT.auth.resetPassword,"POST",payload)
}


interface shareQuantumPayload {
email:string,
tenant_id:string,
role: "ADVISOR"| "PARTNER"
}
export const shareQuantum =(payload:shareQuantumPayload) => {
  return apiInvoker<{message:string}>(END_POINT.auth.inviteUser,"POST",payload)
}

interface twoFactorAuthenticationPayload{
  otp:string;
}
interface twoFactorAuthenticationResponse{
   access_token:string;
  token_type:string;
  user_id:string;
  email:string;
  message:string;
}

export const twoFactorAuthentication = (payload:twoFactorAuthenticationPayload) => {
  return apiInvoker<twoFactorAuthenticationResponse>(END_POINT.auth.twoFA,"POST",payload)
}