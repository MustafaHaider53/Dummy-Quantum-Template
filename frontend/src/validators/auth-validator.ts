import { z } from "zod";

// SignUp Validation
export const signUpSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, { message: 'Email is required.' })
      .email({
        message: 'Please enter a valid email address (Ex: johndoe@domain.com).',
      }),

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
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });





// Login Validation
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" }),

  password: z
    .string()
    .trim()
    .min(1, { message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" })
    .max(32, { message: "Password must not exceed 32 characters" }),
});




// OTP / Code Validation
export const codeSchema = z.object({
  verificationCode: z
    .string().trim()
    .length(6, "Enter a valid 6-digit code")
    .regex(/^\d{6}$/, "Code must be numeric"),
});




// reset password schema for forgot password page
export const forgotPassword = z
  .object({
    password: z.string()
      .trim()
      .min(1, {message: "Password is required."})
      .min(8, {message:"Password must be at least 8 characters."})
      .max(32, {message:"Password must not exceed 32 characters."})
      .regex(/[A-Z]/, {message:"Password must include at least one uppercase letter."})
      .regex(/[a-z]/, {message:"Password must include at least one lowercase letter."})
      .regex(/[0-9]/, {message:"Password must include at least one number."})
      .regex(/[^A-Za-z0-9]/, {message:"Password must include at least one special character."}),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });




  /** Forgot-password: request reset link */
export const forgotEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required." })
    .email({ message: "Please enter a valid email address." }),
});

// Type helpers (optional)
export type SignUpData = z.infer<typeof signUpSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type CodeData = z.infer<typeof codeSchema>;
export type ForgotPasswordData =z.infer<typeof forgotPassword>;
export type ForgotEmailData = z.infer<typeof forgotEmailSchema>;