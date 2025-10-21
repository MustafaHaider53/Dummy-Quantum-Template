import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

interface FormState {
  email: string;
}

export const ForgotPassword: React.FC = () => {
  const [form, setForm] = useState<FormState>({ email: "" });

  const handleChange =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [key]: e.target.value });
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // Prevent page reload
    console.log("Submitted Email:", form.email);
    // You can call your API or show a success message here
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Forgot Password?
      </h2>
      <p className="text-center text-xs text-black/60 mb-3 sm:mb-7">
        Enter the email address associated with your account.
      </p>

      <InputField
        label="Email address"
        value={form.email}
        onChange={handleChange("email")}
        placeholder="abc@gmail.com"
      />

      <Button
        type="submit"
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Continue
      </Button>
    </form>
  );
};
