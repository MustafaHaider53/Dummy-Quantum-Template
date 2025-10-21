import { z } from "zod";
export const profile = z.object({
  first_name: z.string()
  .trim()
  .min(1, "First name is required")
  .min(2, "First name must be at least 2 characters")
  .max(30, "First name must be at most 30 characters")
  .regex(/^[A-Za-z\s]+$/, { message: "First name can only contain letters and spaces" })
  .transform((val) => (val ?? "").trim()),

last_name: z.string()
  .trim()
  .min(1, "Last name is required")
  .min(2, "Last name must be at least 2 characters")
  .max(30, "Last name must be at most 30 characters")
  .regex(/^[A-Za-z\s]+$/, { message: "Last name can only contain letters and spaces" })
  .transform((val) => (val ?? "").trim()),


  phone_number: z
    .string()
    .regex(/^\+?[1-9]\d{9,14}$/, {
      message: "Invalid phone number format",
    }),

  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required." })
    .email({
      message: "Please enter a valid email address (Ex: johndoe@domain.com).",
    }),

  active: z.boolean(),
});






export const setNewPassword =z.object({
    old_password: z.string()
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

    confirm_password: z.string().min(1, {message:"Please confirm your password."})

    
}).refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });


export type ProfileData = z.infer<typeof profile>;
export type SetNewPasswordData =z.infer< typeof setNewPassword>