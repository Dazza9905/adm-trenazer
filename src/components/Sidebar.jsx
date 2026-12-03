import * as React from "react";
import {
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  FolderOpen,
} from "lucide-react";
import { presentations } from "../content.js";
import { QUIZ_MODES } from "../quiz.js";
import { GLOSSARY_CATEGORIES, glossaryTerms } from "../glossary.js";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Sidebar({
  open,
  onClose,
  folders,
  onToggleFolder,
  moduleId,
  onSelectModule,
  activeView = "trainer", // "trainer" | "quiz" | "theory"
  activeQuizMode = null,
  activeTermId = null,
  onNavigateHash,
  progress,
  totalSolved,
  presentationSource,
}) {
  return (
    <>
      <aside className={cn("sidebar", open && "open")}>
        <div className="sidebar-scroll">
          {/* Malé písomky (ÁNO / NIE) */}
          <div className="px-2 pb-1.5 text-[11px] font-medium text-muted-foreground">
            Testy a teória
          </div>

          <details
            className="presentation-folder"
            data-folder="pisomky"
            open={folders.pisomky}
            onToggle={(e) => onToggleFolder("pisomky", e.currentTarget.open)}
          >
            <summary>
              <ChevronRight className="folder-chevron size-3.5" />
              <ClipboardCheck className="size-3.5 text-[var(--focus-blue)] shrink-0" />
              <span className="flex flex-col min-w-0 leading-tight">
                <span className="truncate text-foreground">
                  Malé písomky (ÁNO/NIE)
                </span>
                <small className="truncate text-[10.5px] font-normal text-muted-foreground">
                  Test 04 · Nekonečný · +1/−1
                </small>
              </span>
            </summary>
            <nav className="module-nav" aria-label="Malé písomky (ÁNO/NIE)">
              {QUIZ_MODES.map((m) => {
                const active = activeView === "quiz" && activeQuizMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={cn("nav-item btn-tactile", active && "active")}
                    data-quiz-mode={m.id}
                    onClick={() => onNavigateHash?.(`#pisomky/${m.id}`)}
                  >
                    <span className="nav-icon font-mono text-xs w-4 text-center shrink-0">
                      {m.icon}
                    </span>
                    <span className="truncate flex-1">{m.shortTitle}</span>
                  </button>
                );
              })}
            </nav>
          </details>

          <details
            className="presentation-folder"
            data-folder="teoria"
            open={folders.teoria}
            onToggle={(e) => onToggleFolder("teoria", e.currentTarget.open)}
          >
            <summary>
              <ChevronRight className="folder-chevron size-3.5" />
              <BookOpen className="size-3.5 text-muted-foreground shrink-0" />
              <span className="flex flex-col min-w-0 leading-tight">
                <span className="truncate text-foreground">Teória a pojmy</span>
                <small className="truncate text-[10.5px] font-normal text-muted-foreground">
                  {glossaryTerms.length} prepojených pojmov
                </small>
              </span>
            </summary>
            <nav className="module-nav" aria-label="Teória a pojmy">
              {GLOSSARY_CATEGORIES.map((cat) => {
                const items = glossaryTerms.filter((t) => t.category === cat.id);
                return (
                  <div key={cat.id} className="flex flex-col gap-0.5 mt-1 first:mt-0">
                    <span className="px-2 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {cat.label}
                    </span>
                    {items.map((term) => {
                      const active =
                        activeView === "theory" && activeTermId === term.id;
                      return (
                        <button
                          key={term.id}
                          type="button"
                          className={cn("nav-item btn-tactile", active && "active")}
                          data-theory-nav={term.id}
                          onClick={() => onNavigateHash?.(`#teoria/${term.id}`)}
                        >
                          <span className="nav-icon font-mono text-[11px] w-4 text-center shrink-0 opacity-65">
                            §
                          </span>
                          <span className="truncate flex-1">{term.shortTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </nav>
          </details>

          <div className="px-2 pt-3 pb-1.5 text-[11px] font-medium text-muted-foreground">
            Prezentácie
          </div>
          {presentations.map((p) => (
            <details
              key={p.id}
              className="presentation-folder"
              data-folder={p.id}
              open={folders[p.id]}
              onToggle={(e) => onToggleFolder(p.id, e.currentTarget.open)}
            >
              <summary>
                <ChevronRight className="folder-chevron size-3.5" />
                <FolderOpen className="size-3.5 text-muted-foreground shrink-0" />
                <span className="flex flex-col min-w-0 leading-tight">
                  <span className="truncate text-foreground">{p.title}</span>
                  <small className="truncate text-[10.5px] font-normal text-muted-foreground">
                    {p.subtitle}
                  </small>
                </span>
              </summary>
              <nav className="module-nav" aria-label={p.title}>
                {p.modules.map((x) => {
                  const active = activeView === "trainer" && moduleId === x.id;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      className={cn(
                        "nav-item btn-tactile",
                        active && "active",
                      )}
                      data-module={x.id}
                      onClick={() => onSelectModule(x.id)}
                    >
                      <span className="nav-icon font-mono text-xs w-4 text-center shrink-0">
                        {x.icon}
                      </span>
                      <span className="truncate flex-1">{x.title}</span>
                      {progress[x.id] ? (
                        <Badge variant="muted" className="nav-count px-1 py-0 text-[10px]">
                          {progress[x.id]}
                        </Badge>
                      ) : null}
                    </button>
                  );
                })}
              </nav>
            </details>
          ))}
        </div>

        <Separator />

        <div className="p-3.5 flex flex-col gap-2 bg-[var(--surface-sunken)]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Vyriešené príklady</span>
            <b className="font-mono tabular-nums text-foreground">
              {totalSolved}
            </b>
          </div>
          <Progress value={Math.min(100, totalSolved * 5)} max={100} />
          <a
            href={presentationSource}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground no-underline transition-colors"
          >
            <ExternalLink className="size-3" />
            <span>Otvoriť prezentáciu (PDF)</span>
          </a>
        </div>
      </aside>

      {open && (
        <button
          type="button"
          className="scrim"
          id="close-menu"
          aria-label="Zatvoriť menu"
          onClick={onClose}
        />
      )}
    </>
  );
}
