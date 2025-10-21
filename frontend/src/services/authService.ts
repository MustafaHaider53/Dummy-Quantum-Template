import { END_POINT } from "@/lib/apiURL";
import apiInvoker from "@/lib/apiInvoker";

interface signinType {
  email: string;
  password: string;
}
interface loginResponse {
  message: string;
  user_id: string;
  expires_in: number;
}
export const login = (payload: signinType) => {
  return apiInvoker<loginResponse>(END_POINT.auth.login, "POST", payload);
};

interface twoFactorAuthenticationPayload {
  otp: string;
  user_id: string;
}
interface twoFactorAuthenticationResponse {
  token: string;
}

export const twoFactorAuthentication = (
  payload: twoFactorAuthenticationPayload
) => {
  return apiInvoker<twoFactorAuthenticationResponse>(
    END_POINT.auth.twoFA,
    "POST",
    payload
  );
};

interface signupPayload {
  email: string;
  password: string;
  phone_number: string;
  first_name: null;
  last_name: null;
  token?: string;
}
interface signupResponse {
  details: string;
  user_id: string;
  tenant_i: string;
  group: string;
  phone_numbe: string;
  first_name: string;
  last_name: string;
  email: string;
}

export const signup = (payload: signupPayload) => {
  return apiInvoker<signupResponse>(END_POINT.auth.signup, "POST", payload);
};

interface forgotPasswordType {
  email: string;
}
export const forgotPassword = (payload: forgotPasswordType) => {
  return apiInvoker<{ detail: string }>(
    END_POINT.auth.forgotPassword,
    "POST",
    payload
  );
};

interface otpVerificationPayload {
  otp: string;
}

export const otpVerification = (payload: otpVerificationPayload) => {
  return apiInvoker<{ detail: string }>(
    END_POINT.auth.otpVerification,
    "POST",
    payload
  );
};

interface resetPasswordPayload {
  verification_code: string;
  password: string;
}
export const resetpassword = (payload: resetPasswordPayload) => {
  return apiInvoker<{ message: string }>(
    END_POINT.auth.resetPassword,
    "POST",
    payload
  );
};

export interface inviteMemberPayload {
  email: string;
  tenant_id: string;
  role: string;
}
interface inviteMemberResponse {
  message: string;
}
export const inviteMemberService = (payload: inviteMemberPayload) => {
  return apiInvoker<inviteMemberResponse>(
    END_POINT.auth.members,
    "POST",
    payload
  );
};

export interface groupedRoles {
  message?: string;
  id: string;
  tenant: {
    id: string;
    user: {
      id: string;
      email: string;
      first_name: string;
      last_name: string;
    };
  };
  group: string;
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
  };
}
interface getInviteRolesResponse {
  items: groupedRoles[];
  total: number;
  page: number;
  pages: number;
  per_page: number;
}

export const getInviteRoles = ({
  currentPage,
  per_page,
}: {
  currentPage: number;
  per_page: number;
}) => {
  // FIXED: Use GET endpoint for fetching roles
  const url = `${END_POINT.auth.get_account_roles}?page=${currentPage}&per_page=${per_page}`;
  return apiInvoker<getInviteRolesResponse>(url, "GET");
};

export interface switchAccountPayload {
  group_id: string;
}
interface switchAccountResponse {
  message?: string;
  token: string;
}
export const switchAccount = (payload: switchAccountPayload) => {
  // CRITICAL FIX: Ensure correct endpoint is used
  console.log("🔄 Calling switch_account API:", {
    endpoint: END_POINT.auth.switch_account,
    payload,
  });

  return apiInvoker<switchAccountResponse>(
    END_POINT.auth.switch_account,
    "POST",
    payload
  );
};

export const getMembersService = () => {
  return apiInvoker<getInviteRolesResponse>(END_POINT.auth.members, "GET");
};

export interface deleteMemeberPaylaod {
  group_id: string;
}
export const deleteMemebersService = (payload: deleteMemeberPaylaod) => {
  return apiInvoker<{ message: string }>(
    END_POINT.auth.members,
    "DELETE",
    payload
  );
};

export interface updateMemeberPayload {
  group_id: string;
  group: string;
}
export const updateMemberService = (payload: updateMemeberPayload) => {
  return apiInvoker<{ message: string }>(
    END_POINT.auth.members,
    "PATCH",
    payload
  );
};
