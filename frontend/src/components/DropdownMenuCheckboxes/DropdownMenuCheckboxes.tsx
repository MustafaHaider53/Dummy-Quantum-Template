
import * as React from "react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";

type Checked = DropdownMenuCheckboxItemProps["checked"];

type CheckboxItem = {
  id: string;
  label: string;
  defaultChecked?: Checked;
  disabled?: boolean;
};

type DropdownMenuCheckboxesProps = {
  title?: string;
  items: CheckboxItem[];
  onChange?: (checkedItems: Record<string, Checked>) => void;
  children: React.ReactNode; 
};

export function DropdownMenuCheckboxes({
  title = "Options",
  items,
  onChange,
  children,
}: DropdownMenuCheckboxesProps) {
  const [checkedItems, setCheckedItems] = React.useState<
    Record<string, Checked>
  >(() =>
    items.reduce((acc, item) => {
      acc[item.id] = item.defaultChecked ?? false;
      return acc;
    }, {} as Record<string, Checked>)
  );

  const handleChange = (id: string, value: Checked) => {
    setCheckedItems((prev) => {
      const updated = { ...prev, [id]: value };
      onChange?.(updated);
      return updated;
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {children} {/* 👈 parent decides the trigger */}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>{title}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.map((item) => (
          <DropdownMenuCheckboxItem
            key={item.id}
            checked={checkedItems[item.id]}
            onCheckedChange={(val) => handleChange(item.id, val)}
            disabled={item.disabled}
          >
            {item.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
