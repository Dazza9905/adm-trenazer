import * as React from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Link2,
  Search,
} from "lucide-react";
import {
  GLOSSARY_CATEGORIES,
  glossaryById,
  glossaryTerms,
} from "../glossary.js";
import { quizQuestions } from "../quiz.js";
import { GlossaryText } from "@/components/GlossaryText.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CATEGORY_MAP = Object.fromEntries(
  GLOSSARY_CATEGORIES.map((c) => [c.id, c.label]),
);

export function TheoryWorkspace({
  activeTermId,
  onSelectTerm,
  onPracticeTopic,
}) {
  const [query, setQuery] = React.useState("");
  const [catFilter, setCatFilter] = React.useState("all");

  const selectedTerm =
    glossaryById[activeTermId] || glossaryTerms[0];

  const filteredTerms = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryTerms.filter((t) => {
      if (catFilter !== "all" && t.category !== catFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.points.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, catFilter]);

  const relatedQuestions = React.useMemo(
    () => quizQuestions.filter((q) => q.terms.includes(selectedTerm.id)),
    [selectedTerm.id],
  );

  const examCount = relatedQuestions.filter((q) => q.source === "exam").length;
  const aiCount = relatedQuestions.filter((q) => q.source === "ai").length;

  return (
    <main className="trainer-main theory-main">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-border bg-secondary text-[var(--focus-blue)]">
            <BookOpen className="size-4" />
          </span>
          <h1 className="m-0 text-base sm:text-lg font-bold tracking-tight truncate">
            Teória a pojmy
          </h1>
          <Badge variant="muted" className="hidden sm:inline-flex">
            {glossaryTerms.length} pojmov
          </Badge>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 px-2.5"
          onClick={() => onPracticeTopic?.(selectedTerm.category)}
        >
          <span>Precvičiť ÁNO/NIE ({CATEGORY_MAP[selectedTerm.category]})</span>
          <ArrowRight className="size-3.5" />
        </Button>
      </div>

      {/* Split layout: Left index + Right concise concept detail */}
      <div className="theory-workspace">
        {/* Index Column */}
        <section className="theory-index-card">
          <div className="p-2.5 border-b border-border bg-[var(--surface-sunken)] flex flex-col gap-2 shrink-0">
            <div className="relative">
              <Search className="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Hľadať pojem (ťah, Prim, MST…)"
                aria-label="Hľadať pojem v teórii"
                className="w-full h-8 rounded-[6px] border border-border bg-card pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[var(--focus-blue)]"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                className={cn(
                  "filter-pill btn-tactile",
                  catFilter === "all" && "active",
                )}
                onClick={() => setCatFilter("all")}
              >
                Všetko
              </button>
              {GLOSSARY_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={cn(
                    "filter-pill btn-tactile",
                    catFilter === c.id && "active",
                  )}
                  onClick={() => setCatFilter(c.id)}
                >
                  {c.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="theory-index-list">
            {filteredTerms.length === 0 ? (
              <p className="m-0 p-4 text-xs text-muted-foreground text-center">
                Žiadny pojem nezodpovedá hľadaniu.
              </p>
            ) : (
              filteredTerms.map((term) => {
                const isActive = term.id === selectedTerm.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    data-theory-item={term.id}
                    className={cn(
                      "theory-index-item btn-tactile",
                      isActive && "active",
                    )}
                    onClick={() => onSelectTerm(term.id)}
                  >
                    <span className="font-semibold text-[12.5px] leading-snug text-left">
                      {term.shortTitle}
                    </span>
                    <span className="text-[10.5px] text-muted-foreground truncate text-left">
                      {CATEGORY_MAP[term.category]}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </section>

        {/* Concept Detail Column */}
        <article className="theory-detail-card" data-active-term={selectedTerm.id}>
          <div className="px-4 py-3 border-b border-border bg-[var(--surface-sunken)] flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {CATEGORY_MAP[selectedTerm.category]}
              </span>
              <h2 className="m-0 text-base sm:text-lg font-bold tracking-tight text-foreground">
                {selectedTerm.title}
              </h2>
            </div>
            <Badge variant="outline" className="font-mono text-[11px]">
              #{selectedTerm.id}
            </Badge>
          </div>

          <div className="theory-detail-body">
            {/* Core definition */}
            <div className="rounded-[8px] border border-[var(--focus-blue-border)] bg-[var(--focus-blue-soft)] px-3.5 py-2.5 text-sm font-medium leading-relaxed text-foreground">
              <GlossaryText
                text={selectedTerm.summary}
                excludeTermId={selectedTerm.id}
                onSelectTerm={onSelectTerm}
              />
            </div>

            {/* Key points (stručná a k pointe) */}
            <div className="flex flex-col gap-2">
              <h3 className="m-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Kľúčové pravidlá (k pointe)
              </h3>
              <ul className="m-0 pl-4 list-disc flex flex-col gap-2 text-[13.5px] leading-relaxed text-foreground/95">
                {selectedTerm.points.map((pt, idx) => (
                  <li key={idx}>
                    <GlossaryText
                      text={pt}
                      excludeTermId={selectedTerm.id}
                      onSelectTerm={onSelectTerm}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Concrete example / counterexample */}
            {selectedTerm.example && (
              <div className="rounded-[8px] border border-border bg-[var(--surface-sunken)] px-3.5 py-2.5 text-[13px] leading-relaxed">
                <span className="font-semibold text-foreground mr-1.5">
                  Príklad / chyták:
                </span>
                <span className="text-muted-foreground">
                  <GlossaryText
                    text={selectedTerm.example}
                    excludeTermId={selectedTerm.id}
                    onSelectTerm={onSelectTerm}
                  />
                </span>
              </div>
            )}

            {/* Cross-links between concepts */}
            {selectedTerm.related?.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Link2 className="size-3.5" />
                  <span>Prepojené pojmy (klikni pre prechod)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedTerm.related.map((relId) => {
                    const rel = glossaryById[relId];
                    if (!rel) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        data-related-term={relId}
                        onClick={() => onSelectTerm(relId)}
                        className="related-term-card btn-tactile"
                      >
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="font-semibold text-xs text-foreground">
                            {rel.title}
                          </span>
                          <ArrowRight className="size-3.5 text-muted-foreground shrink-0" />
                        </div>
                        <span className="text-[11.5px] text-muted-foreground line-clamp-2 text-left">
                          {rel.summary}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Link to True/False quiz coverage */}
            {relatedQuestions.length > 0 && (
              <div className="rounded-[8px] border border-border bg-card px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[var(--status-ok)] shrink-0" />
                  <span>
                    Tento pojem sa objavuje v{" "}
                    <strong className="text-foreground">
                      {relatedQuestions.length} otázkach
                    </strong>{" "}
                    ({examCount} z Malého testu 04, {aiCount} AI variácií).
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="h-7 px-2.5 text-xs"
                  onClick={() => onPracticeTopic?.(selectedTerm.category)}
                >
                  Otestovať sa
                </Button>
              </div>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
