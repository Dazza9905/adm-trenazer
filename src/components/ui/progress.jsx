import * as React from "react";
import { cn } from "@/lib/utils";

const Progress = React.forwardRef(({ className, value = 0, max = 100, ...props }, ref) => {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-[4px] bg-muted border border-border",
        className,
      )}
      {...props}
    >
      <div
        className="h-full w-full bg-[var(--focus-blue)] transition-transform duration-200 ease-[var(--spring-fluid)] will-change-transform"
        style={{ transform: `translate3d(-${100 - pct}%, 0, 0)` }}
      />
    </div>
  );
});
Progress.displayName = "Progress";

export { Progress };
