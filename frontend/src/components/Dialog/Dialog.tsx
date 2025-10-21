// components/DialogBox/DialogBox.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { type ReactNode } from "react";

interface DialogBoxProps {
  isOpen: boolean;
  title?: string;
  icon?: ReactNode;
  description?: string;
  toggleButton?: () => void;
  children: ReactNode;
  showCloseButton?: boolean;
}

export const DialogBox = ({
  isOpen = false,
  title,
  description,
  children,
  showCloseButton,
  icon,
  toggleButton,
}: DialogBoxProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && toggleButton) {
          toggleButton();
        }
      }}
    >
      <DialogContent
        showCloseButton={showCloseButton}
        className="max-h-[90vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none]"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <DialogHeader>
          {icon ? (
            <DialogTitle className="text-center flex items-center gap-2">
              {icon} {title}
            </DialogTitle>
          ) : (
            <DialogTitle className="text-center flex items-center justify-center">
              {title}
            </DialogTitle>
          )}

          {description && (
            <DialogDescription className="text-center">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="pt-2">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
