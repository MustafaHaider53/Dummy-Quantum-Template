import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { InputField } from "@/components/InputField/InputField";
import { Copy } from "lucide-react";
import { Link } from "react-router-dom";

interface FormState {
  qrCode: string;
}

export const QRCode: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    qrCode: "",
  });

  const handleChange =
    (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [key]: e.target.value });
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // No action needed here unless you want to submit QR code value
    console.log("QR Code value:", form.qrCode);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[440px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center"
    >
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Multi Factor Authenticator
      </h2>

      <p className="text-xs text-center text-black/60">
        Use your authentication app to scan this QR code. If you
        <br />
        don’t have an authentication app on your device, you’ll
        <br />
        need to install one now.{" "}
        <a
          href="/signin"
          className="underline text-primaryBrown font-semibold"
        >
          Learn More
        </a>
      </p>

      {/* QR code container */}
      <div className="w-[200px] h-[200px] shadow-md rounded-lg flex justify-center items-center my-4 p-4">
        Your QR Code here
      </div>

      <div className="w-full flex items-center justify-between relative">
        <InputField
          value={form.qrCode}
          onChange={handleChange("qrCode")}
          placeholder="8728327dswbijsnajnu239" label={""}        />
        <Copy className="relative right-8 top-1/2 cursor-pointer text-primaryBrown" />
      </div>

      <Link
        to="/verification-code"
        className="text-primaryBrown text-sm font-semibold mt-3"
      >
        Can’t scan the QR code?
      </Link>
    </form>
  );
};
