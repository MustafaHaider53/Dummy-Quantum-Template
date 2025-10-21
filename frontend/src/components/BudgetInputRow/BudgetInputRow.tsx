import { InputField } from "../InputField/InputField";
import { Pencil, Check } from "lucide-react";
import { BsBriefcaseFill } from "react-icons/bs";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props {
  label: string;
  value: string;
  isEditing: boolean;
  labelField: UseFormRegisterReturn;
  valueField: UseFormRegisterReturn;
  onToggleEdit: () => void;
}

export const BudgetInputRow = ({
  label,
  value,
  isEditing,
  labelField,
  valueField,
  onToggleEdit,
}: Props) => {
  return (
    <div className="flex items-center justify-between border border-gray-200 rounded-xl py-2 px-4 bg-white my-3 shadow-sm">
      <div className="flex items-center space-x-3">
        <BsBriefcaseFill className="text-primaryBrown" size={20} />
        {isEditing ? (
          <input
            {...labelField}
            type="text"
            value={value}
            defaultValue={label}
            className="border rounded-md px-2 py-1 text-sm sm:text-base w-40"
          />
        ) : (
          <span className="text-sm text-gray-700">{label}</span>
        )}
      </div>
      <div className="flex items-center space-x-2 ">
        <InputField
          label=""
          placeholder="$1200"
          type="text"
          {...valueField}
          className="w-[70px] h-8 rounded-md text-sm font-semibold text-right text-primaryBrown placeholder:text-primaryBrown"
        />
        <button onClick={onToggleEdit} type="button">
          {isEditing ? (
            <Check size={16} className="text-green-500 cursor-pointer" />
          ) : (
            <Pencil
              size={16}
              className="text-primaryBrown cursor-pointer border-b-2 border-primaryBrown"
            />
          )}
        </button>
      </div>
    </div>
  );
};
