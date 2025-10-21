import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // Appearance
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
        "dark:bg-input/30 border border-gray-300 bg-transparent text-white",

        // Size & layout
        "flex h-12 w-full min-w-0 rounded-xl px-3 py-1 text-base shadow-xs",

        // Disable all focus effects and force border to stay the same
        "focus:outline-none focus:ring-0 focus:border-gray-300",

        // Disable when needed
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",

        className
      )}
      {...props}
    />
  );
}

export { Input };
