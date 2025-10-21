import React, { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Search } from "lucide-react";
import clsx from "clsx";
import "./InputField.css";
interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  showPasswordToggle?: boolean;
  variant?: "primary" | "secondary" | "secondaryDark";
  onSearchClick?: () => void;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      type = "text",
      showPasswordToggle = false,
      variant = "primary",
      onSearchClick,
      ...rest
    },
    ref
  ) => {
    const [show, setShow] = React.useState(false);
    const inputType = showPasswordToggle ? (show ? "text" : "password") : type;

    const inputClass = clsx(
      `w-full pr-10 dark:bg-trasparent dark:text-white dark:placeholder:text-white ${
        type === "number" ? "no-spinner" : ""
      }`,
      {
        primary:
          "text-secondaryBlack text-sm sm:text-base rounded-lg h-9 sm:h-12 sm:mb-2 mb-3.5 mt-1",
        secondary:
          "border border-gray-300 bg-transparent text-white text-sm rounded-lg h-9 placeholder:!text-white ",
        secondaryDark:
          "border border-gray-300 bg-transparent text-white text-sm rounded-lg h-9 placeholder:!text-white ",
      }[variant]
    );

    return (
      <div className=" w-full">
        <Label className="text-label  dark:text-white text-xs sm:text-base font-normal m-0 p-0">
          {label}
        </Label>
        <div className="relative">
          <Input type={inputType} ref={ref} className={inputClass} {...rest} />
          {showPasswordToggle && (
            <button
              type="button"
              className="absolute inset-y-0 right-2 flex items-center text-black/40  cursor-pointer"
              onClick={() => setShow(!show)}
            >
              {show ? (
                <Eye size={16} className="text-primaryBrown" />
              ) : (
                <EyeOff size={16} className="text-primaryBrown" />
              )}
            </button>
          )}
          {variant !== "primary" && !showPasswordToggle && (
            <button
              type="button"
              className="absolute inset-y-0 right-0 object-cover px-5 flex items-center text-white/60 hover:text-white transition rounded-md hover:bg-black/5 cursor-pointer"
              onClick={onSearchClick}
            >
              <Search
                className={`${
                  variant === "secondaryDark" ? "text-black" : "text-white"
                }`}
                size={16}
              />
            </button>
          )}
        </div>
      </div>
    );
  }
);

InputField.displayName = "InputField";
