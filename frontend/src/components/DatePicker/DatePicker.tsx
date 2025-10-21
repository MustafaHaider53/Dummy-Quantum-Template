"use client";

import * as React from "react";
import { CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
interface Calendar22Props {
  onChange: (date: string) => void;
  value: string;
}
export const Calendar22: React.FC<Calendar22Props> = ({ onChange, value }) => {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  React.useEffect(() => {
    if (value) {
      setDate(new Date(value));
    }
  }, [value]);
  React.useEffect(() => {
    if (date) {
      onChange(date.toISOString().slice(0, 10)); // Format date as YYYY-MM-DD
    }
  }, [date, onChange]);
  return (
    <div className="flex flex-col gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="dark:text-white dark:bg-lightBlack" asChild>
          <Button
            variant="outline"
            id="date"
            className="justify-between font-normal cursor-pointer text-primaryBrown hover:text-primaryBrown/80"
          >
            {date ? date.toLocaleDateString() : "Filter by date"}
            <CalendarDays />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
