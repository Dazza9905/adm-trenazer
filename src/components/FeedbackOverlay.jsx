import * as React from "react";
import { GlossaryText } from "@/components/GlossaryText.jsx";
import { cn } from "@/lib/utils";

export function FeedbackOverlay({ feedback, awarded, onDismiss, onSelectTerm }) {
  if (!feedback) return null;

  return (
    <div
      className={cn(
        "feedback",
        feedback.ok ? "positive" : "negative",
      )}
      data-complete={String(awarded)}
      role="status"
    >
      <button
        type="button"
        id="dismiss-feedback"
        className="feedback-dismiss btn-tactile"
        aria-label="Zavrieť vysvetlenie"
        onClick={onDismiss}
      >
        ×
      </button>
      <b>
        {feedback.ok ? "✓" : "↳"} {feedback.title}
      </b>
      {feedback.details.map((d, i) => (
        <p key={i}>
          {onSelectTerm ? (
            <GlossaryText text={d} onSelectTerm={onSelectTerm} />
          ) : (
            d
          )}
        </p>
      ))}
    </div>
  );
}
