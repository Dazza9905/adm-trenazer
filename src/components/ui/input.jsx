import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex h-9 w-full rounded-[6px] border border-input bg-muted px-3 py-1.5 text-sm text-foreground font-mono placeholder:text-[var(--tertiary-foreground)] transition-colors focus-visible:border-[var(--focus-blue)] disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
