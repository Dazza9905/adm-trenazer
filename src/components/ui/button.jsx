import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-tactile inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] text-xs font-medium cursor-pointer disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border border-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:opacity-92",
        secondary:
          "bg-secondary text-secondary-foreground border border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-accent hover:border-[var(--border-strong)]",
        outline:
          "bg-card text-foreground border border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:bg-accent hover:border-[var(--border-strong)]",
        ghost:
          "bg-transparent text-muted-foreground border border-transparent hover:bg-accent hover:text-foreground",
        destructive:
          "bg-[var(--status-err-bg)] text-[var(--status-err-fg)] border border-[var(--status-err-border)] hover:brightness-110",
      },
      size: {
        default: "h-9 px-3.5 py-2",
        sm: "h-8 px-2.5 text-xs",
        xs: "h-7 px-2 text-[11px]",
        lg: "h-10 px-4 text-sm",
        icon: "h-8 w-8 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
