import { z } from "zod";
export const profile = z.object({
  username: z.string().min(2, "Username is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});



export const setNewPassword =z.object({
    currentpassword: z.string()
      .trim()
      .min(1, {message: "Password is required."})
      .min(8, {message:"Password must be at least 8 characters."})
      .max(32, {message:"Password must not exceed 32 characters."}),
   password: z
      .string()
      .trim()
      .min(1, {message: "Password is required."})
      .min(8, {message:"Password must be at least 8 characters."})
      .max(32, {message:"Password must not exceed 32 characters."})
      .regex(/[A-Z]/, {message:"Password must include at least one uppercase letter."})
      .regex(/[a-z]/, {message:"Password must include at least one lowercase letter."})
      .regex(/[0-9]/, {message:"Password must include at least one number."})
      .regex(/[^A-Za-z0-9]/, {message:"Password must include at least one special character."}),

    confirmPassword: z.string().min(1, {message:"Please confirm your password."}),

    accountType: z.enum(["Advisor", "Admin", "User"], {
      errorMap: () => ({ message: "Select a valid account type." }),
    }),
})

export type ProfileData =z.infer<typeof profile>
export type SetNewPasswordData =z.infer< typeof setNewPassword>