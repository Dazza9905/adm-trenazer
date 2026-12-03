import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[4px] border px-1.5 py-0.5 text-[11px] font-medium font-mono tabular-nums transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-secondary text-foreground",
        muted: "border-border bg-muted text-muted-foreground",
        accent:
          "border-[var(--focus-blue-border)] bg-[var(--focus-blue-bg)] text-[var(--focus-blue)]",
        success:
          "border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] text-[var(--status-ok-fg)]",
        danger:
          "border-[var(--status-err-border)] bg-[var(--status-err-bg)] text-[var(--status-err-fg)]",
        status:
          "rounded-full border-border bg-muted px-2 text-[11px] font-sans text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
