import * as React from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, Link2, X } from "lucide-react";
import {
  GLOSSARY_CATEGORIES,
  glossaryById,
  tokenizeGlossaryText,
} from "../glossary.js";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS = Object.fromEntries(
  GLOSSARY_CATEGORIES.map((c) => [c.id, c.label]),
);

/**
 * Renders text with key ADM graph theory terms underlined and clickable.
 */
export function GlossaryText({
  text,
  excludeTermId = null,
  onSelectTerm,
  className,
}) {
  const tokens = React.useMemo(
    () => tokenizeGlossaryText(text, excludeTermId),
    [text, excludeTermId],
  );

  return (
    <span className={className}>
      {tokens.map((tok, idx) =>
        tok.type === "term" ? (
          <button
            key={`${tok.termId}-${idx}`}
            type="button"
            data-term={tok.termId}
            className="glossary-term"
            title={glossaryById[tok.termId]?.summary || tok.text}
            onClick={(e) => {
              e.stopPropagation();
              onSelectTerm?.(tok.termId);
            }}
          >
            {tok.text}
          </button>
        ) : (
          <React.Fragment key={idx}>{tok.text}</React.Fragment>
        ),
      )}
    </span>
  );
}

/**
 * Interactive concept card modal opened when clicking any underlined term.
 * Supports chaining through related terms and jumping straight into #teoria/<id>.
 */
export function TermPopover({
  termId,
  history = [],
  onSelectTerm,
  onBack,
  onClose,
  onOpenInTheory,
}) {
  const term = termId ? glossaryById[termId] : null;

  React.useEffect(() => {
    if (!term) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [term, onClose]);

  if (!term) return null;

  return (
    <div
      className="term-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="term-modal-title"
      onClick={onClose}
    >
      <div
        className="term-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3 bg-[var(--surface-sunken)]">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-[5px] border border-border bg-card px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <ArrowLeft className="size-3" />
                  Späť
                </button>
              )}
              <Badge variant="muted" className="text-[10.5px]">
                {CATEGORY_LABELS[term.category] || "Teória"}
              </Badge>
            </div>
            <h3
              id="term-modal-title"
              className="m-0 text-base font-bold tracking-tight text-foreground"
            >
              {term.title}
            </h3>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Zavrieť pojem"
            onClick={onClose}
            className="shrink-0"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="p-4 flex flex-col gap-3 overflow-y-auto max-h-[68dvh]">
          <p className="m-0 text-sm font-medium leading-relaxed text-foreground rounded-[8px] border border-[var(--focus-blue-border)] bg-[var(--focus-blue-soft)] px-3 py-2">
            <GlossaryText
              text={term.summary}
              excludeTermId={term.id}
              onSelectTerm={onSelectTerm}
            />
          </p>

          <ul className="m-0 pl-4 list-disc flex flex-col gap-1.5 text-[13px] leading-relaxed text-foreground/90">
            {term.points.map((pt, i) => (
              <li key={i}>
                <GlossaryText
                  text={pt}
                  excludeTermId={term.id}
                  onSelectTerm={onSelectTerm}
                />
              </li>
            ))}
          </ul>

          {term.example && (
            <div className="rounded-[8px] border border-border bg-[var(--surface-sunken)] px-3 py-2 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground mr-1">Príklad:</span>
              <GlossaryText
                text={term.example}
                excludeTermId={term.id}
                onSelectTerm={onSelectTerm}
              />
            </div>
          )}

          {term.related?.length > 0 && (
            <div className="flex flex-col gap-1.5 pt-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Link2 className="size-3" />
                <span>Súvisiace pojmy</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {term.related.map((relId) => {
                  const rel = glossaryById[relId];
                  if (!rel) return null;
                  return (
                    <button
                      key={relId}
                      type="button"
                      className="term-chip btn-tactile"
                      onClick={() => onSelectTerm(relId)}
                    >
                      {rel.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border px-4 py-2.5 bg-[var(--surface-sunken)]">
          <span className="text-[11px] text-muted-foreground">
            Klikni na ľubovoľný podčiarknutý pojem pre rýchly prechod
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenInTheory?.(term.id)}
            className="h-7 px-2.5 text-xs shrink-0"
          >
            <BookOpen className="size-3.5" />
            <span>Otvoriť v Teórii</span>
            <ArrowUpRight className="size-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
