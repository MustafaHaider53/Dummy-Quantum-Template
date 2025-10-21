import { Pencil, Trash2 } from "lucide-react";
import { currencyFormat } from "@/utils/helperfunctions";
import dashboardIcons from "@/assets/dashboard/dashboardIcons";
import { ConfirmDialog } from "@/modals/Confirm/ConfirmDialog";
import { useState } from "react";
interface Props {
  label: string | undefined;
  value?: number;
  onClickEdit?: () => void;
  onDelete?: () => void;
}

export const BudgetInputRow = ({
  label,
  value,
  onClickEdit,
  onDelete,
}: Props) => {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between border border-gray-200 dark:border-white/20 rounded-xl py-2 px-4 bg-white dark:bg-lightBlack my-3 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="w-10">
          <dashboardIcons.Breifcase />
        </div>
        <p className="text-sm sm:text-base text-secondaryBlack dark:text-white">
          {label}
        </p>
      </div>
      <div className="flex items-center justify-end space-x-3 py-1.5">
        <p className="text-sm font-semibold text-right text-primaryBrown border border-primaryBrown dark:text-white dark:border-white/20 px-5  py-1.5 rounded-lg ">
          {currencyFormat(value!)}
        </p>

        <Pencil
          onClick={onClickEdit}
          size={20}
          className="text-primaryBrown cursor-pointer  hover:text-primaryBrown/80 dark:text-white dark:hover:text-white/80"
        />
        <Trash2
          onClick={() => setConfirm(true)}
          className="w-5 h-5 text-red-600 cursor-pointer hover:text-red-600/80"
        />
        <ConfirmDialog
          isOpen={confirm}
          toggleButton={() => setConfirm(false)}
          onConfirm={onDelete}
          title="Are you sure?"
        />
      </div>
    </div>
  );
};
