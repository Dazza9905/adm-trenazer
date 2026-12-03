import * as React from "react";
import {
  ChevronDown,
  Grid3X3,
  Network,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { isCv9 } from "./cv9.js";
import { isCv10, getPrompt10 } from "./cv10.js";
import { isCv11, getPrompt11 } from "./cv11.js";
import { isCv12, getPrompt12 } from "./cv12.js";
import { useTrainer } from "@/hooks/useTrainer.js";
import { getCountTask, getPrompt9, LEVELS } from "@/lib/trainer-logic.js";
import { Topbar } from "@/components/Topbar.jsx";
import { Sidebar } from "@/components/Sidebar.jsx";
import { GraphCanvas } from "@/components/GraphCanvas.jsx";
import { WeightMatrix } from "@/components/WeightMatrix.jsx";
import { AnswerPanel } from "@/components/AnswerPanel.jsx";
import { TheoryDrawer } from "@/components/TheoryDrawer.jsx";
import { FeedbackOverlay } from "@/components/FeedbackOverlay.jsx";
import { SettingsView } from "@/components/SettingsView.jsx";
import { StatsView } from "@/components/StatsView.jsx";
import { QuizWorkspace } from "@/components/QuizWorkspace.jsx";
import { TheoryWorkspace } from "@/components/TheoryWorkspace.jsx";
import { GlossaryText, TermPopover } from "@/components/GlossaryText.jsx";
import { QUIZ_MODES } from "./quiz.js";
import { glossaryTerms } from "./glossary.js";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/lib/utils";

const ALGO_MODES = [
  { value: "steps", label: "Krok za krokom" },
  { value: "whole", label: "Celý výsledok" },
];

function parseAppHash(hash) {
  if (!hash) return { view: "trainer" };
  if (hash === "#statistiky") return { view: "stats" };
  if (hash === "#nastavenia") return { view: "settings" };
  if (hash.startsWith("#pisomky")) {
    const [rawPath, queryStr] = hash.slice("#pisomky".length).split("?");
    const seg = rawPath.replace(/^\//, "");
    const validMode = QUIZ_MODES.some((m) => m.id === seg) ? seg : "test04";
    const params = new URLSearchParams(queryStr || "");
    return {
      view: "quiz",
      quizMode: validMode,
      topic: params.get("topic") || "all",
    };
  }
  if (hash.startsWith("#teoria")) {
    const seg = hash.slice("#teoria".length).replace(/^\//, "");
    return {
      view: "theory",
      termId: seg || glossaryTerms[0].id,
    };
  }
  return { view: "trainer" };
}

export default function App() {
  const t = useTrainer();
  const [notationOpen, setNotationOpen] = React.useState(false);
  const [termModal, setTermModal] = React.useState({
    termId: null,
    history: [],
  });

  const openTermPopover = React.useCallback((nextId) => {
    setTermModal((prev) => {
      if (prev.termId === nextId) return prev;
      return {
        termId: nextId,
        history: prev.termId ? [...prev.history, prev.termId] : [],
      };
    });
  }, []);

  const backTermPopover = React.useCallback(() => {
    setTermModal((prev) => {
      if (!prev.history.length) return { termId: null, history: [] };
      const copy = [...prev.history];
      const previous = copy.pop();
      return { termId: previous, history: copy };
    });
  }, []);

  const closeTermPopover = React.useCallback(() => {
    setTermModal({ termId: null, history: [] });
  }, []);

  const openTermInTheory = React.useCallback(
    (termId) => {
      setTermModal({ termId: null, history: [] });
      t.navigateHash(`#teoria/${termId}`);
    },
    [t],
  );

  const route = React.useMemo(() => parseAppHash(t.hash), [t.hash]);

  if (route.view === "stats") {
    return (
      <StatsView
        attempts={t.attempts}
        statsLimit={t.statsLimit}
        onLimitChange={t.setStatsLimit}
      />
    );
  }

  if (route.view === "settings") {
    return (
      <SettingsView
        personalization={t.personalization}
        trainingMode={t.trainingMode}
        theme={t.theme}
        level={t.exercise.level}
        attempts={t.attempts}
        progress={t.progress}
        onUpdateSetting={t.updateSetting}
        onImportData={t.importBackupData}
      />
    );
  }

  const { exercise, activeGraph, currentState, currentModule, currentPresentation } = t;
  const cv9 = isCv9(exercise.moduleId);
  const cv10 = isCv10(exercise.moduleId);
  const cv11 = isCv11(exercise.moduleId);
  const cv12 = isCv12(exercise.moduleId);
  const showTestingInlineStatus =
    t.trainingMode === "testing" && t.feedback && !t.feedbackRequested;
  const showFeedbackOverlay =
    route.view === "trainer" &&
    Boolean(t.feedback) &&
    (t.trainingMode === "learning" || t.feedbackRequested);

  const taskPrompt = showTestingInlineStatus
    ? t.feedback.ok
      ? "✓ Správne."
      : "↳ Nesprávne."
    : cv12
      ? getPrompt12(exercise.q12)
      : cv11
        ? getPrompt11(exercise.q11)
        : cv10
          ? getPrompt10(exercise.q10)
          : cv9
            ? getPrompt9(exercise.moduleId, currentModule, activeGraph, exercise.q9)
            : exercise.moduleId === "counts"
              ? getCountTask(
                  activeGraph,
                  exercise.focusVertex,
                  exercise.countVariant,
                ).question
              : currentModule.prompt;

  const matrixDefault = cv9 || exercise.moduleId === "dtsp10";
  const canToggleMatrix =
    (cv9 || cv10 || cv11) && activeGraph.weighted;
  const isMatrixShown = matrixDefault
    ? activeGraph.weighted && t.matrixMode
    : canToggleMatrix
      ? activeGraph.weighted && t.cv10MatrixMode
      : false;
  const handleToggleMatrix = matrixDefault
    ? t.toggleMatrixMode
    : t.toggleCv10MatrixMode;

  return (
    <div className={cn("trainer-shell", t.sidebarCollapsed && "sidebar-collapsed")}>
      <Topbar
        onToggleMenu={t.toggleSidebar}
        sidebarCollapsed={t.sidebarCollapsed}
        menuOpen={t.menuOpen}
      />

      <div className={cn("layout", t.sidebarCollapsed && "sidebar-collapsed")}>
        <Sidebar
          open={t.menuOpen}
          onClose={() => t.setMenuOpen(false)}
          folders={t.folders}
          onToggleFolder={t.setFolderOpen}
          moduleId={exercise.moduleId}
          onSelectModule={t.selectModule}
          activeView={route.view}
          activeQuizMode={route.quizMode || null}
          activeTermId={route.termId || null}
          onNavigateHash={t.navigateHash}
          progress={t.progress}
          totalSolved={t.totalSolved}
          presentationSource={currentPresentation.source}
        />

        {route.view === "quiz" ? (
          <QuizWorkspace
            mode={route.quizMode}
            initialTopic={route.topic}
            onChangeMode={(nextMode) => t.navigateHash(`#pisomky/${nextMode}`)}
            onSelectTerm={openTermPopover}
            onOpenInTheory={openTermInTheory}
          />
        ) : route.view === "theory" ? (
          <TheoryWorkspace
            activeTermId={route.termId}
            onSelectTerm={(termId) => t.navigateHash(`#teoria/${termId}`)}
            onPracticeTopic={(topic) =>
              t.navigateHash(`#pisomky/infinite?topic=${encodeURIComponent(topic)}`)
            }
          />
        ) : (
        <main className="trainer-main">
          {/* Header + Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span
                key={t.exerciseSeq}
                className="boundary-bounce hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-border bg-secondary font-mono text-xs font-bold text-[var(--focus-blue)]"
              >
                {currentModule.icon}
              </span>
              <h1 className="m-0 text-base sm:text-lg font-bold tracking-tight truncate">
                {currentModule.title}
              </h1>
            </div>

            <div className="toolbar flex flex-wrap items-center gap-1.5">
              <SegmentedControl
                items={LEVELS}
                value={exercise.level}
                onValueChange={(lvl) => t.selectLevel(lvl)}
                ariaLabel="Obťažnosť"
                dataAttr="data-level"
                className="segments"
              />
              <TheoryDrawer
                moduleId={exercise.moduleId}
                open={t.helpOpen}
                onOpenChange={t.setHelpOpen}
              />
              <Button
                id="new"
                variant="outline"
                size="sm"
                onClick={() => t.nextExercise()}
                className="h-8 px-2.5"
              >
                <RefreshCw />
                <span className="hidden sm:inline">Nový príklad</span>
                <span className="sm:hidden">Nový</span>
              </Button>
            </div>
          </div>

          {/* Focused Task Prompt Banner */}
          <section
            className={cn(
              "task-card shrink-0 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2",
              showTestingInlineStatus
                ? t.feedback.ok
                  ? "border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] text-[var(--status-ok-fg)]"
                  : "border-[var(--status-err-border)] bg-[var(--status-err-bg)] text-[var(--status-err-fg)]"
                : "border-border bg-card text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
            )}
          >
            <h2
              role={showTestingInlineStatus ? "status" : undefined}
              className="m-0 text-xs sm:text-sm font-semibold leading-snug tracking-tight"
            >
              {showTestingInlineStatus ? (
                taskPrompt
              ) : (
                <GlossaryText
                  text={taskPrompt}
                  onSelectTerm={openTermPopover}
                />
              )}
            </h2>
            {t.algo && (
              <SegmentedControl
                items={ALGO_MODES}
                value={t.mode}
                onValueChange={t.setMode}
                ariaLabel="Režim algoritmu"
                dataAttr="data-mode"
                className="mode-switch"
              />
            )}
          </section>

          {/* Main Split Workspace */}
          <div className="workspace">
            {/* Graph / Weight Matrix Panel */}
            <section className="graph-card">
              <div className="panel-header flex items-center justify-between gap-2 px-3 py-1.5 border-b border-border bg-[var(--surface-sunken)] shrink-0">
                <span className="text-[11px] font-semibold tracking-wide uppercase text-muted-foreground truncate">
                  {isMatrixShown ? "Matica váh" : "Graf"}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge variant="muted" className="compact-hide">
                    {activeGraph.vertices.length}V · {activeGraph.edges.length}E
                  </Badge>
                  {!isMatrixShown && (
                    <div
                      className="zoom-controls inline-flex items-center rounded-[6px] border border-border bg-card overflow-hidden"
                      role="group"
                      aria-label="Priblíženie grafu"
                    >
                      <button
                        id="zoom-out"
                        type="button"
                        className="zoom-btn btn-tactile"
                        aria-label="Oddialiť graf"
                        title="Oddialiť graf"
                        disabled={t.graphZoom <= 0.5}
                        onClick={() => t.setGraphZoom((z) => z - 0.15)}
                      >
                        <ZoomOut className="size-3" />
                      </button>
                      <button
                        id="zoom-reset"
                        type="button"
                        className="zoom-pct btn-tactile"
                        aria-label="Obnoviť priblíženie na 100 %"
                        title="Obnoviť 100 %"
                        onClick={() => t.setGraphZoom(1)}
                      >
                        {Math.round(t.graphZoom * 100)}%
                      </button>
                      <button
                        id="zoom-in"
                        type="button"
                        className="zoom-btn btn-tactile"
                        aria-label="Priblížiť graf"
                        title="Priblížiť graf"
                        disabled={t.graphZoom >= 2.5}
                        onClick={() => t.setGraphZoom((z) => z + 0.15)}
                      >
                        <ZoomIn className="size-3" />
                      </button>
                    </div>
                  )}
                  {canToggleMatrix && (
                    <Button
                      id="v9-matrix"
                      variant="outline"
                      size="xs"
                      className="h-6 px-2 text-[11px]"
                      onClick={handleToggleMatrix}
                    >
                      {isMatrixShown ? (
                        <>
                          <Network className="size-3" /> Graf
                        </>
                      ) : (
                        <>
                          <Grid3X3 className="size-3" /> Matica
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              <div className="graph-stage">
                {isMatrixShown ? (
                  <WeightMatrix
                    graph={activeGraph}
                    editable={["eulerize", "semi9"].includes(exercise.moduleId)}
                    notes={t.matrixNotes}
                    onNoteChange={t.updateMatrixNote}
                  />
                ) : (
                  <GraphCanvas
                    graph={activeGraph}
                    moduleId={exercise.moduleId}
                    mode={t.mode}
                    algo={t.algo}
                    focusVertex={exercise.focusVertex}
                    currentState={currentState}
                    onVertexClick={t.handleGraphVertexClick}
                    zoom={t.graphZoom}
                    onZoomChange={t.setGraphZoom}
                  />
                )}
              </div>

              {/* Hack 5: Smooth CSS Grid height:auto notation drawer */}
              <div className="notation shrink-0 border-t border-border bg-card px-3 py-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setNotationOpen((o) => !o)}
                  aria-expanded={notationOpen}
                  className="flex w-full items-center justify-between gap-2 bg-transparent border-0 p-0 text-left text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <span className="font-mono text-[11px]">
                    Zápis grafu G = (V, E)
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 shrink-0 transition-transform duration-200 ease-[var(--spring-fluid)]",
                      notationOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className="collapsible-drawer"
                  data-open={String(notationOpen)}
                >
                  <div className="collapsible-drawer-inner">
                    <div className="pt-1.5 flex flex-col gap-0.5 font-mono text-[11px] text-foreground break-words">
                      <p className="m-0">
                        V = {"{"}
                        {activeGraph.vertices.join(", ")}
                        {"}"}
                      </p>
                      <p className="m-0">
                        E = {"{"}
                        {activeGraph.edges
                          .map(
                            (e) =>
                              `${e.a}${activeGraph.directed ? "→" : "–"}${e.b}${activeGraph.weighted ? ` [${e.weight}]` : ""}`,
                          )
                          .join(", ")}
                        {"}"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive Answer Panel */}
            <AnswerPanel
              exercise={exercise}
              activeGraph={activeGraph}
              currentState={currentState}
              algo={t.algo}
              mode={t.mode}
              selected={t.selected}
              onToggleOption={t.toggleOption}
              answer={t.answer}
              onAnswerChange={t.setAnswer}
              draft9={t.draft9}
              finalized={t.finalized}
              awarded={t.awarded}
              trainingMode={t.trainingMode}
              errorShakeSeq={t.errorShakeSeq}
              exerciseSeq={t.exerciseSeq}
              onCheck={t.checkAnswer}
              onHint={t.requestHint}
              onNext={() => t.nextExercise()}
              onPerformCv8={t.performCv8Action}
              onVertex9={t.handleVertex9}
              onPick10={t.perform10Pick}
              onVertex11={t.perform11Vertex}
              onVertex12={t.perform12Vertex}
              onResetFlowPath={t.resetFlowPath}
              onStepBack={t.stepBack}
              onStepForward={t.stepForward}
              onJumpHistory={t.jumpHistory}
            />
          </div>
        </main>
        )}
      </div>

      {showFeedbackOverlay && (
        <FeedbackOverlay
          feedback={t.feedback}
          awarded={t.awarded}
          onDismiss={t.dismissFeedback}
          onSelectTerm={openTermPopover}
        />
      )}

      <TermPopover
        termId={termModal.termId}
        history={termModal.history}
        onSelectTerm={openTermPopover}
        onBack={backTermPopover}
        onClose={closeTermPopover}
        onOpenInTheory={openTermInTheory}
      />
    </div>
  );
}
