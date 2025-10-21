import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

interface FormState {
  password: string;
  confirmPassword: string;
}

export const ResetPassword: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    password: "",
    confirmPassword: "",
  });

  const handleChange =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [key]: e.target.value });
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    console.log("Resetting password:", form.password);
    // Call API or navigation logic here
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:scale-80 scale-75 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-xl sm:text-2xl text-center font-semibold text-secondaryBlack mb-2">
        Create New Password
      </h2>
      <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
        Your new password must be different from previously used password.
      </p>

      <div className="flex flex-col space-y-4 w-full">
        <InputField
          label="New password"
          value={form.password}
          onChange={handleChange("password")}
          placeholder="********"
          showPasswordToggle
        />
        <InputField
          label="Confirm password"
          value={form.confirmPassword}
          onChange={handleChange("confirmPassword")}
          placeholder="********"
          showPasswordToggle
        />
      </div>

      <div className="flex items-start relative justify-end space-x-2 text-black/60 w-full mb-7">
        <label className="text-xs ml-1">Both passwords should match.</label>
      </div>

      <Button type="submit" className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer">
        Continue
      </Button>
    </form>
  );
};
