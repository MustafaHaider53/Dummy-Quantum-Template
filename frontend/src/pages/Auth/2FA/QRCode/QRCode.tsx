import React, { useEffect, useState } from "react";
import { InputField } from "@/components/InputField/InputField";
import { Copy } from "lucide-react";
import { Link } from "react-router-dom";

export const QRCode: React.FC = () => {
  const [qrCode, setQRCode] = useState("");

  // Simulate backend assigning QR code
  useEffect(() => {
    // Replace this with actual backend logic
    setQRCode("8728327dswbijsnajnu239");
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(qrCode).then(() => {
      console.log("Copied to clipboard:", qrCode);
      // Optional: show a toast/snackbar here
    });
  };

  return (
    <form className="sm:scale-80 scale-75 sm:space-y-2 w-[360px] sm:w-[440px] shadow-lg p-12 bg-white rounded-lg flex flex-col items-center">
      <h2 className="text-2xl text-center font-semibold text-secondaryBlack">
        Multi Factor Authenticator
      </h2>

      <p className="text-xs text-center text-black/60">
        Use your authentication app to scan this QR code. If you
        <br />
        don’t have an authentication app on your device, you’ll
        <br />
        need to install one now.{" "}
        <a href="/signin" className="underline text-primaryBrown font-semibold">
          Learn More
        </a>
      </p>

      {/* QR code container */}
      <div className="w-[200px] h-[200px] shadow-md rounded-lg flex justify-center items-center my-4 p-4">
        Your QR Code here
      </div>

      {/* Read-only input with copy button */}
      <div className="w-full flex items-center justify-between relative">
        <InputField
          value={qrCode}
          readOnly
          placeholder="Loading QR Code..."
          label=""
        />
        <Copy
          onClick={handleCopy}
          className="relative right-8 top-1/2  cursor-pointer text-primaryBrown"
        />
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
