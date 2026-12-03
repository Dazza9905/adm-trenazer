import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Anti-Slop Segmented Control with Hack 4 & Hack 6:
 * GPU-composited sliding glider using transform: translate3d() (never animating `left`).
 */
export function SegmentedControl({
  items,
  value,
  onValueChange,
  ariaLabel,
  className,
  dataAttr = "data-value",
}) {
  const containerRef = React.useRef(null);
  const itemRefs = React.useRef({});
  const [glider, setGlider] = React.useState({ x: 0, width: 0, ready: false });

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    const activeEl = itemRefs.current[value];
    if (!container || !activeEl) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    setGlider({
      x: activeRect.left - containerRect.left,
      width: activeRect.width,
      ready: true,
    });
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
    if (typeof ResizeObserver === "undefined" || !containerRef.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure, items.length]);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex items-center rounded-[6px] border border-border bg-muted p-[2px]",
        className,
      )}
    >
      {glider.ready && (
        <span
          aria-hidden="true"
          className="tab-glider"
          style={{
            width: `${glider.width}px`,
            transform: `translate3d(${glider.x}px, 0, 0)`,
          }}
        />
      )}
      {items.map((item) => {
        const active = item.value === value;
        const extraAttr = { [dataAttr]: item.value };
        return (
          <button
            key={item.value}
            ref={(el) => {
              itemRefs.current[item.value] = el;
            }}
            type="button"
            {...extraAttr}
            aria-pressed={active}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "btn-tactile relative z-[1] inline-flex items-center justify-center rounded-[4px] px-2.5 py-1 text-xs font-medium cursor-pointer whitespace-nowrap transition-colors",
              active
                ? "chosen text-foreground font-semibold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
