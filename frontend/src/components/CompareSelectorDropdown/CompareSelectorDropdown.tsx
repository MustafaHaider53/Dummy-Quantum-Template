"use client";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type ScenarioOption = { id: string; name: string };

type Props = {
  options: ScenarioOption[];
  value: string[]; // selected ids
  onChange: (next: string[]) => void;
  minimum?: number; // default 2
  buttonLabel?: string;
};

export default function CompareSelectorDropdown({
  options,
  value,
  onChange,
  minimum = 2,
  buttonLabel = "Compare",
}: Props) {
  const toggle = (id: string) => {
    onChange(
      value.includes(id) ? value.filter((v) => v !== id) : [...value, id]
    );
  };

  return (
    <div className="flex items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" className="flex items-center gap-2">
            {buttonLabel}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-64">
          <DropdownMenuLabel>Select scenarios to compare</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {options.map((opt) => {
            const checked = value.includes(opt.id);
            return (
              <DropdownMenuCheckboxItem
                key={opt.id}
                checked={checked}
                onCheckedChange={() => toggle(opt.id)}
                className="cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {checked ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="h-4 w-4" />
                  )}
                  {opt.name}
                </span>
              </DropdownMenuCheckboxItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      <span className="text-sm text-muted-foreground">
        {value.length >= minimum
          ? `${value.length} selected`
          : `Select at least ${minimum}`}
      </span>
    </div>
  );
}
