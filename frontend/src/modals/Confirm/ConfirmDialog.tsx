import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  toggleButton: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
}

export const ConfirmDialog = ({
  isOpen,
  title = "Are you sure?",
  description,
  toggleButton,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
}: ConfirmDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={toggleButton}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="!text-base sm:!text-xl !font-semibold text-secondaryBlack dark:text-white">
            {title}
          </DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        <div className="border-b-1 border-black/10 my-1 w-full dark:border-white"></div>
        </DialogHeader>

        <DialogFooter className="flex flex-col sm:flex-row sm:justify-center gap-2 w-full ">
          <Button
            className="w-full sm:w-1/2 cursor-pointer bg-transparent dark:bg-transparent text-secondaryBlack dark:text-white text-sm sm:text-base py-5"
            variant="outline"
            onClick={toggleButton}
          >
            {cancelText}
          </Button>

          <Button
            className="w-full sm:w-1/2 cursor-pointer bg-red-800 dark:bg-red-800 hover:bg-red-800/80 dark:hover:bg-red-800/80 py-5 text-sm sm:text-base"
            variant="destructive"
            onClick={() => {
              onConfirm && onConfirm();
              toggleButton();
            }}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
