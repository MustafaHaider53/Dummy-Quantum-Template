import { create } from "zustand";

export interface AuthFormState {
  email: string;
  password: string;
  confirmPassword: string;
  accountType: "Advisor" | "Admin" | "User";
  verificationCode: string;
  setField: (field: keyof AuthFormState, value: string) => void;
  resetForm: () => void;
}

export const useAuthStore = create<AuthFormState>((set) => ({
  email: "",
  password: "",
  confirmPassword: "",
  accountType: "Advisor",
  verificationCode: "",
  setField: (field, value) =>
    set((state) => ({ ...state, [field]: value })),
  resetForm: () =>
    set({
      email: "",
      password: "",
      confirmPassword: "",
      accountType: "Advisor",
      verificationCode: "",
    }),
}));
