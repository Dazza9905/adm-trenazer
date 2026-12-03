import * as React from "react";
import { BookOpen } from "lucide-react";
import { marked } from "marked";
import { theory } from "../content.js";
import { CheatSheetVisualizer } from "@/components/CheatSheetVisualizer.jsx";

export function TheoryDrawer({ moduleId, open, onOpenChange }) {
  const detailsRef = React.useRef(null);
  const summaryRef = React.useRef(null);

  const html = React.useMemo(
    () => marked.parse(theory[moduleId] || ""),
    [moduleId],
  );

  const handleClose = () => {
    if (detailsRef.current) detailsRef.current.open = false;
    onOpenChange(false);
    summaryRef.current?.focus();
  };

  return (
    <details
      ref={detailsRef}
      className="theory"
      open={open}
      onToggle={(e) => onOpenChange(e.currentTarget.open)}
    >
      <summary ref={summaryRef}>
        <BookOpen className="size-3.5 text-[var(--focus-blue)]" />
        Malý ťahák <span>Postup, logika a pravidlá</span>
      </summary>
      <button
        type="button"
        id="close-theory"
        className="theory-close btn-tactile"
        aria-label="Zavrieť ťahák"
        onClick={handleClose}
      >
        ×
      </button>
      <div className="theory-content">
        <CheatSheetVisualizer moduleId={moduleId} open={open} />
        <div
          className="theory-markdown"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </details>
  );
}
