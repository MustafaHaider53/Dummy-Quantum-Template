import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { InputField } from "@/components/InputField/InputField";
import { Button } from "@/components/ui/button";

interface FormState {
  verificationCode: string;
}

export const VerificationCode: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    verificationCode: "",
  });

  const handleChange =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, ""); // Only digits
      setForm({ ...form, [key]: value });
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Verification Code:", form.verificationCode);
    // Add API call or next-step navigation logic here
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[430px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Multi Factor Authenticator
      </h2>

      <p className="text-center text-sm text-black/60 mb-3 sm:mb-7">
        Enter the code that you see in your authenticator app
      </p>

      <InputField
        label="Verification Code"
        value={form.verificationCode}
        onChange={handleChange("verificationCode")}
        placeholder="023322"
      />

      <Button
        type="submit"
        className="w-full bg-primaryBrown py-6 rounded-xl cursor-pointer"
      >
        Verify Code
      </Button>

      <p className="text-sm text-center text-black/60">
        Didn't Receive Code?{" "}
        <a
          href="/signin"
          className="underline text-primaryBrown font-semibold"
        >
          Resend
        </a>
      </p>
    </form>
  );
};
