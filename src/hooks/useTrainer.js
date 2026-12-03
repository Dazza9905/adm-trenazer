import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  exercisePath,
  parseExercisePath,
  seededRandom,
  newExerciseSeed,
} from "../exercise-route.js";
import { choosePracticeModule, validateBackup } from "../stats.js";
import { presentations, labels, walkLabels } from "../content.js";
import {
  randomGraph,
  properties,
  degree,
  components,
  walkInfo,
  incident,
  other,
  initialAlgorithm,
  algorithmAction,
  hintAction,
} from "../graph.js";
import {
  isCv9,
  step9,
  make9,
  initial9,
  action9,
  hint9,
  withCopies,
  finishEuler,
  conditionAnswers,
  conditionLabels,
  hamiltonPaths,
  tourCost,
  cutVertices,
  weight,
} from "../cv9.js";
import {
  isCv10,
  make10,
  initial10,
  pickVertex10,
  relaxValue10,
  hint10,
} from "../cv10.js";
import {
  isCv11,
  make11,
  initial11,
  action11Edge,
  action11Vertex,
  hint11,
  treeLabels,
} from "../cv11.js";
import {
  isCv12,
  make12,
  initial12,
  action12Flow,
  action12Matching,
  checkMatching12,
  hint12,
  withFlowLabels,
} from "../cv12.js";
import {
  applyThemeInstant,
  buildWalkCostDetails,
  explainProperty,
  explainWalk,
  getCountTask,
  makeSequence,
  parseVertexSequence,
} from "@/lib/trainer-logic.js";

const ALL_MODULES = presentations.flatMap((p) => p.modules);

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem("adm-v1")) || {};
  } catch {
    return {};
  }
}

function getPresentationFor(moduleId) {
  return (
    presentations.find((p) => p.modules.some((m) => m.id === moduleId)) ||
    presentations[0]
  );
}

function getModuleFor(moduleId) {
  return ALL_MODULES.find((m) => m.id === moduleId) || ALL_MODULES[0];
}

function buildExercise(moduleId, level, seed) {
  const rng = seededRandom(seed);
  if (isCv12(moduleId)) {
    const q12 = make12(moduleId, level, rng);
    return {
      moduleId,
      level,
      seed,
      q9: null,
      q10: null,
      q11: null,
      q12,
      baseGraph: q12.g,
      sequence: [],
      focusVertex: q12.start || "",
      countVariant: 0,
      history: [initial12(q12)],
      cursor: 0,
    };
  }
  if (isCv11(moduleId)) {
    const q11 = make11(moduleId, level, rng);
    return {
      moduleId,
      level,
      seed,
      q9: null,
      q10: null,
      q11,
      q12: null,
      baseGraph: q11.g,
      sequence: [],
      focusVertex: q11.start || "",
      countVariant: 0,
      history: [initial11(q11)],
      cursor: 0,
    };
  }
  if (isCv10(moduleId)) {
    const q10 = make10(moduleId, level, rng);
    return {
      moduleId,
      level,
      seed,
      q9: null,
      q10,
      q11: null,
      q12: null,
      baseGraph: q10.g,
      sequence: [],
      focusVertex: q10.focus ?? q10.start ?? "",
      countVariant: 0,
      history: [initial10(q10)],
      cursor: 0,
    };
  }
  if (isCv9(moduleId)) {
    const q9 = make9(moduleId, level, rng);
    return {
      moduleId,
      level,
      seed,
      q9,
      q10: null,
      q11: null,
      q12: null,
      baseGraph: q9.g,
      sequence: [],
      focusVertex: "",
      countVariant: 0,
      history: [initial9()],
      cursor: 0,
    };
  }
  let g;
  let sequence = [];
  let countVariant = 0;
  while (true) {
    countVariant = Math.floor(rng() * 4);
    g = randomGraph(level, moduleId, rng);
    if (["walk", "cost"].includes(moduleId)) {
      g.directed = false;
      if (!g.edges.length) continue;
      sequence = makeSequence(g, rng);
      if (moduleId === "walk" && rng() < 0.25) {
        sequence = g.vertices.slice(0, 3);
        for (let i = sequence.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [sequence[i], sequence[j]] = [sequence[j], sequence[i]];
        }
      }
      if (sequence.length < 2) continue;
    }
    break;
  }
  const focusVertex = g.vertices[Math.floor(rng() * g.vertices.length)];
  return {
    moduleId,
    level,
    seed,
    q9: null,
    q10: null,
    q11: null,
    q12: null,
    baseGraph: g,
    sequence,
    focusVertex,
    countVariant,
    history: [initialAlgorithm(g)],
    cursor: 0,
  };
}

export function useTrainer() {
  const saved = useMemo(() => loadSaved(), []);

  const initialFolders = useMemo(
    () => ({
      ...Object.fromEntries(
        presentations.map((p) => [
          p.id,
          typeof saved.folders?.[p.id] === "boolean" ? saved.folders[p.id] : true,
        ]),
      ),
      pisomky:
        typeof saved.folders?.pisomky === "boolean"
          ? saved.folders.pisomky
          : true,
      teoria:
        typeof saved.folders?.teoria === "boolean"
          ? saved.folders.teoria
          : false,
    }),
    [saved],
  );

  const initialSetup = useMemo(() => {
    const savedLevel = ["easy", "medium", "hard", "fiit"].includes(saved.level)
      ? saved.level
      : "easy";
    const savedPersonalization = saved.personalization === true;
    const savedAttempts = Array.isArray(saved.attempts)
      ? saved.attempts.slice(-2000)
      : [];
    const lastExercise = saved.lastExercise || "";
    const parsed =
      parseExercisePath(window.location.pathname, presentations) ||
      (window.location.pathname === "/" &&
        parseExercisePath(lastExercise, presentations));

    if (parsed) {
      return {
        exercise: buildExercise(parsed.moduleId, parsed.level, parsed.seed),
        level: parsed.level,
      };
    }
    const chosenModule = savedPersonalization
      ? choosePracticeModule(
          savedAttempts,
          ALL_MODULES.map((m) => m.id),
          savedLevel,
        )
      : "types";
    const seed = newExerciseSeed();
    return {
      exercise: buildExercise(chosenModule, savedLevel, seed),
      level: savedLevel,
    };
  }, [saved]);

  const [hash, setHash] = useState(() => window.location.hash);
  const [theme, setThemeState] = useState(() => saved.theme || "dark");
  const [trainingMode, setTrainingModeState] = useState(() =>
    saved.trainingMode === "testing" ? "testing" : "learning",
  );
  const [personalization, setPersonalizationState] = useState(
    () => saved.personalization === true,
  );
  const [progress, setProgress] = useState(() => saved.progress || {});
  const [attempts, setAttempts] = useState(() =>
    Array.isArray(saved.attempts) ? saved.attempts.slice(-2000) : [],
  );
  const [folders, setFolders] = useState(initialFolders);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => saved.sidebarCollapsed === true,
  );
  const [graphZoom, setGraphZoomState] = useState(() => {
    const z = Number(saved.graphZoom);
    return Number.isFinite(z) ? Math.min(2.5, Math.max(0.5, z)) : 1;
  });
  const [statsLimit, setStatsLimit] = useState(20);

  const [exercise, setExercise] = useState(initialSetup.exercise);
  const [mode, setMode] = useState("steps");
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [matrixMode, setMatrixMode] = useState(true);
  const [cv10MatrixMode, setCv10MatrixMode] = useState(false);
  const [matrixNotes, setMatrixNotes] = useState({});
  const [selected, setSelected] = useState([]);
  const [answer, setAnswer] = useState("");
  const [draft9, setDraft9] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [feedbackRequested, setFeedbackRequested] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const [finalized, setFinalized] = useState(false);

  const [errorShakeSeq, setErrorShakeSeq] = useState(0);
  const [exerciseSeq, setExerciseSeq] = useState(1);

  const activeAttemptRef = useRef(null);
  const completionTimerRef = useRef(null);
  const lastExerciseRef = useRef(
    exercisePath(
      getPresentationFor(initialSetup.exercise.moduleId),
      getModuleFor(initialSetup.exercise.moduleId),
      initialSetup.exercise.level,
      initialSetup.exercise.seed,
    ),
  );

  const latestRef = useRef({});
  latestRef.current = {
    exercise,
    theme,
    trainingMode,
    personalization,
    progress,
    attempts,
    folders,
    sidebarCollapsed,
    graphZoom,
    mode,
    selected,
    answer,
    draft9,
    awarded,
    finalized,
  };

  const persistState = useCallback((overrides = {}) => {
    const cur = latestRef.current;
    const payload = {
      level: overrides.level ?? cur.exercise.level,
      theme: overrides.theme ?? cur.theme,
      trainingMode: overrides.trainingMode ?? cur.trainingMode,
      personalization: overrides.personalization ?? cur.personalization,
      progress: overrides.progress ?? cur.progress,
      attempts: overrides.attempts ?? cur.attempts,
      folders: overrides.folders ?? cur.folders,
      sidebarCollapsed: overrides.sidebarCollapsed ?? cur.sidebarCollapsed,
      graphZoom: overrides.graphZoom ?? cur.graphZoom,
      lastExercise: overrides.lastExercise ?? lastExerciseRef.current,
    };
    try {
      localStorage.setItem("adm-v1", JSON.stringify(payload));
    } catch {}
  }, []);

  const toggleSidebar = useCallback(() => {
    if (window.innerWidth < 880) {
      setMenuOpen((o) => !o);
    } else {
      setSidebarCollapsed((prev) => {
        const next = !prev;
        persistState({ sidebarCollapsed: next });
        return next;
      });
    }
  }, [persistState]);

  const setGraphZoom = useCallback(
    (nextOrUpdater) => {
      setGraphZoomState((prev) => {
        const raw =
          typeof nextOrUpdater === "function"
            ? nextOrUpdater(prev)
            : nextOrUpdater;
        const clamped = Math.round(Math.min(2.5, Math.max(0.5, raw)) * 100) / 100;
        if (clamped !== prev) persistState({ graphZoom: clamped });
        return clamped;
      });
    },
    [persistState],
  );

  useEffect(() => {
    const path = lastExerciseRef.current;
    const target = path + window.location.hash;
    if (window.location.pathname + window.location.hash !== target) {
      window.history.replaceState({}, "", target);
    }
    persistState({ lastExercise: path });
    applyThemeInstant(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startFresh = useCallback(
    ({
      moduleId = latestRef.current.exercise.moduleId,
      level = latestRef.current.exercise.level,
      seed = newExerciseSeed(),
      navigation = "push",
      clearHash = false,
    } = {}) => {
      clearTimeout(completionTimerRef.current);
      activeAttemptRef.current = null;
      const next = buildExercise(moduleId, level, seed);
      const path = exercisePath(
        getPresentationFor(moduleId),
        getModuleFor(moduleId),
        level,
        seed,
      );
      lastExerciseRef.current = path;
      const nextHash = clearHash ? "" : window.location.hash;
      const target = path + nextHash;
      if (window.location.pathname + window.location.hash !== target) {
        window.history[navigation === "push" ? "pushState" : "replaceState"](
          {},
          "",
          target,
        );
      }
      if (clearHash) setHash("");
      setExercise(next);
      setMatrixNotes({});
      setDraft9([]);
      setSelected([]);
      setAnswer("");
      setFeedback(null);
      setFeedbackRequested(false);
      setAwarded(false);
      setFinalized(false);
      setExerciseSeq((s) => s + 1);
      persistState({ level, lastExercise: path });
    },
    [persistState],
  );

  const nextExercise = useCallback(
    (options = {}) => {
      const cur = latestRef.current;
      const targetLevel = options.level ?? cur.exercise.level;
      let targetModule = options.moduleId ?? cur.exercise.moduleId;
      if (!options.moduleId && cur.personalization) {
        targetModule = choosePracticeModule(
          cur.attempts,
          ALL_MODULES.map((m) => m.id),
          targetLevel,
        );
      }
      startFresh({
        ...options,
        moduleId: targetModule,
        level: targetLevel,
      });
    },
    [startFresh],
  );

  useEffect(() => {
    const onPopState = () => {
      setHash(window.location.hash);
      const route = parseExercisePath(window.location.pathname, presentations);
      if (route && window.location.pathname !== lastExerciseRef.current) {
        startFresh({
          moduleId: route.moduleId,
          level: route.level,
          seed: route.seed,
          navigation: "replace",
        });
      }
    };
    const onHashChange = () => {
      clearTimeout(completionTimerRef.current);
      const nextHash = window.location.hash;
      setHash(nextHash);
      if (!nextHash && latestRef.current.finalized) {
        nextExercise();
      }
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [startFresh, nextExercise]);

  const recordAttempt = useCallback(
    (event) => {
      const cur = latestRef.current;
      if (cur.awarded) return cur.attempts;
      let updated = cur.attempts;
      if (!activeAttemptRef.current) {
        activeAttemptRef.current = {
          moduleId: cur.exercise.moduleId,
          level: cur.exercise.level,
          errors: 0,
          hints: 0,
          solved: false,
        };
        updated = [...cur.attempts, activeAttemptRef.current].slice(-2000);
      } else {
        updated = [...cur.attempts];
      }
      if (event === "error") activeAttemptRef.current.errors++;
      if (event === "hint") activeAttemptRef.current.hints++;
      if (event === "solved") activeAttemptRef.current.solved = true;
      latestRef.current.attempts = updated;
      setAttempts(updated);
      persistState({ attempts: updated });
      return updated;
    },
    [persistState],
  );

  const advanceAfterFeedback = useCallback(
    (delay = 1200) => {
      setFinalized(true);
      latestRef.current.finalized = true;
      clearTimeout(completionTimerRef.current);
      if (latestRef.current.trainingMode === "learning") return;
      const completedAttempt = activeAttemptRef.current;
      completionTimerRef.current = setTimeout(() => {
        if (
          activeAttemptRef.current === completedAttempt &&
          !window.location.hash &&
          latestRef.current.finalized
        ) {
          nextExercise();
        }
      }, delay);
    },
    [nextExercise],
  );

  const markSuccess = useCallback(() => {
    const cur = latestRef.current;
    if (!cur.awarded) {
      const updatedAttempts = recordAttempt("solved");
      const modId = cur.exercise.moduleId;
      const updatedProgress = {
        ...cur.progress,
        [modId]: (cur.progress[modId] || 0) + 1,
      };
      latestRef.current.progress = updatedProgress;
      latestRef.current.awarded = true;
      setProgress(updatedProgress);
      setAwarded(true);
      persistState({ progress: updatedProgress, attempts: updatedAttempts });
      advanceAfterFeedback();
    }
  }, [recordAttempt, persistState, advanceAfterFeedback]);

  const algo = ["fleury", "hierholzer"].includes(exercise.moduleId);
  const currentState = exercise.history[exercise.cursor];

  const activeGraph = useMemo(() => {
    if (isCv12(exercise.moduleId)) {
      return exercise.moduleId === "flow12"
        ? withFlowLabels(exercise.q12, currentState)
        : exercise.q12.g;
    }
    if (isCv11(exercise.moduleId)) {
      return exercise.q11.g;
    }
    if (isCv10(exercise.moduleId)) {
      return exercise.q10.g;
    }
    if (isCv9(exercise.moduleId)) {
      return ["eulerize", "semi9"].includes(exercise.moduleId)
        ? withCopies(exercise.q9, currentState)
        : exercise.q9.g;
    }
    return exercise.baseGraph;
  }, [exercise, currentState]);

  const performCv8Action = useCallback(
    (rawAction, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      setFeedbackRequested(isHint);
      const { exercise: ex } = cur;
      const s = ex.history[ex.cursor];
      const g = ex.baseGraph;
      let action = rawAction;

      if (
        action.type === "vertex" &&
        s.at !== null &&
        !(ex.moduleId === "hierholzer" && !s.cycle.length)
      ) {
        const matches = g.edges.filter(
          (e) =>
            (e.a === s.at && e.b === action.v) ||
            (e.b === s.at && e.a === action.v),
        );
        const edge = matches.find((e) => !s.used.includes(e.id));
        if (!edge) {
          recordAttempt("error");
          setErrorShakeSeq((n) => n + 1);
          setFeedback({
            ok: false,
            title: "Tento krok zatiaľ neplatí.",
            details: [
              matches.length
                ? `Všetky hrany medzi ${s.at} a ${action.v} si už použil.`
                : `Vrchol ${s.at} nie je spojený s vrcholom ${action.v}.`,
            ],
          });
          return;
        }
        action = { type: "edge", id: edge.id };
      }

      const r = algorithmAction(g, s, action, ex.moduleId);
      if (r.error) {
        recordAttempt("error");
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Tento krok zatiaľ neplatí.",
          details: [r.error],
        });
      } else {
        recordAttempt();
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);

        if (r.state.done) {
          setFeedback({
            ok: true,
            title: "Všetky hrany sú prejdené!",
            details: [`Výsledok: ${r.state.route.join(" → ")}`],
          });
          markSuccess();
        } else if (r.note || isHint) {
          setFeedback({
            ok: true,
            title: isHint ? "Nápoveda doplnila jeden krok." : "Cyklus vložený.",
            details: [r.note || `Pokračujeme vo vrchole ${r.state.at}.`],
          });
        } else {
          setFeedback({ ok: true, title: "Správne.", details: [] });
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const perform9 = useCallback(
    (vs, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      setFeedbackRequested(isHint);
      const ex = cur.exercise;
      const s = ex.history[ex.cursor];
      const r = action9(ex.q9, s, vs);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Tento krok neplatí.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);

        if (r.state.done) {
          markSuccess();
          setFeedback({
            ok: true,
            title: "Hotovo.",
            details: [
              ex.moduleId === "rnn9"
                ? `Najlepší výsledok: ${Math.min(...r.state.results.map((x) => x.cost))}.`
                : `Cena výsledku: ${r.state.cost}.`,
            ],
          });
        } else {
          setFeedback(
            isHint
              ? {
                  ok: true,
                  title: "Doplnený jeden krok.",
                  details: [vs.join(" → ")],
                }
              : null,
          );
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const perform10Pick = useCallback(
    (v, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      setFeedbackRequested(isHint);
      const ex = cur.exercise;
      const s = ex.history[ex.cursor];
      const r = pickVertex10(ex.q10, s, v);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Nesprávny výber vrcholu.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        setAnswer("");

        if (r.state.done) {
          markSuccess();
          const doneTitle =
            ex.moduleId === "cpm10"
              ? "Kritická cesta nájdená!"
              : ex.moduleId === "dtsp10"
                ? "Orientovaný cyklus dokončený!"
                : "Dijkstrov algoritmus dokončený!";
          setFeedback({
            ok: true,
            title: doneTitle,
            details: [r.note],
          });
        } else if (isHint) {
          setFeedback({
            ok: true,
            title: `Nápoveda: vybraný vrchol ${v}.`,
            details: [r.note],
          });
        } else {
          setFeedback(null);
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const perform10Relax = useCallback(
    (rawVal, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      setFeedbackRequested(isHint);
      const ex = cur.exercise;
      const s = ex.history[ex.cursor];
      const r = relaxValue10(ex.q10, s, rawVal);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title:
            ex.moduleId === "cpm10"
              ? "Nesprávna hodnota ct(v)."
              : "Nesprávna relaxácia.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        setAnswer("");

        if (r.state.done) {
          markSuccess();
          setFeedback({
            ok: true,
            title: "Dijkstrov algoritmus dokončený!",
            details: [r.note],
          });
        } else if (isHint) {
          setFeedback({
            ok: true,
            title:
              ex.moduleId === "cpm10"
                ? "Nápoveda doplnila hodnotu ct(v)."
                : "Nápoveda doplnila relaxáciu.",
            details: [r.note],
          });
        } else {
          setFeedback(null);
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const perform11Edge = useCallback(
    (pair, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      setFeedbackRequested(isHint);
      const ex = cur.exercise;
      const s = ex.history[ex.cursor];
      const r = action11Edge(ex.q11, s, pair);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Tento krok neplatí.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        if (r.state.done) {
          markSuccess();
          setFeedback({
            ok: true,
            title: "Minimálna kostra hotová!",
            details: [r.note],
          });
        } else if (isHint) {
          setFeedback({
            ok: true,
            title: "Nápoveda doplnila jednu hranu.",
            details: [r.note],
          });
        } else {
          setFeedback(null);
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const perform11Vertex = useCallback(
    (v, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      const ex = cur.exercise;
      if (["kruskal11", "prim11"].includes(ex.moduleId)) {
        const nextDraft = [...cur.draft9, v];
        if (nextDraft.length < 2) {
          latestRef.current.draft9 = nextDraft;
          setDraft9(nextDraft);
          return;
        }
        latestRef.current.draft9 = [];
        setDraft9([]);
        perform11Edge(nextDraft, isHint);
        return;
      }
      if (!["dfs11", "bfs11"].includes(ex.moduleId)) return;
      setFeedbackRequested(isHint);
      const s = ex.history[ex.cursor];
      const r = action11Vertex(ex.q11, s, v);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Nesprávny ďalší vrchol.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        if (r.state.done) {
          markSuccess();
          setFeedback({
            ok: true,
            title:
              ex.moduleId === "dfs11"
                ? "DFS prehľadávanie dokončené!"
                : "BFS prehľadávanie dokončené!",
            details: [r.note],
          });
        } else if (isHint) {
          setFeedback({
            ok: true,
            title: `Nápoveda: vybraný vrchol ${v}.`,
            details: [r.note],
          });
        } else {
          setFeedback(null);
        }
      }
    },
    [perform11Edge, recordAttempt, markSuccess],
  );

  const perform12Vertex = useCallback(
    (v, isHint = false) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      const ex = cur.exercise;
      const s = ex.history[ex.cursor];

      if (ex.moduleId === "matching12") {
        const nextDraft = [...cur.draft9, v];
        if (nextDraft.length < 2) {
          latestRef.current.draft9 = nextDraft;
          setDraft9(nextDraft);
          return;
        }
        latestRef.current.draft9 = [];
        setDraft9([]);
        setFeedbackRequested(isHint);
        const r = action12Matching(ex.q12, s, nextDraft);
        recordAttempt(r.error ? "error" : undefined);
        if (r.error) {
          setErrorShakeSeq((n) => n + 1);
          setFeedback({
            ok: false,
            title: "Túto hranu nemožno pridať.",
            details: [r.error],
          });
        } else {
          const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
          const nextEx = {
            ...ex,
            history: nextHistory,
            cursor: ex.cursor + 1,
          };
          latestRef.current.exercise = nextEx;
          setExercise(nextEx);
          setFeedback(null);
        }
        return;
      }

      // flow12
      setFeedbackRequested(isHint);
      const r = action12Flow(ex.q12, s, v);
      recordAttempt(r.error ? "error" : undefined);
      if (r.error) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Tento krok zlepšujúcej cesty neplatí.",
          details: [r.error],
        });
      } else {
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
        const nextEx = {
          ...ex,
          history: nextHistory,
          cursor: ex.cursor + 1,
        };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        if (r.state.done) {
          markSuccess();
          setFeedback({
            ok: true,
            title: `Maximálny tok = ${r.state.totalFlow}!`,
            details: [r.note],
          });
        } else if (isHint || v === "T") {
          setFeedback({
            ok: true,
            title: v === "T" ? "Zlepšujúca cesta započítaná." : `Nápoveda: krok do ${v}.`,
            details: [r.note],
          });
        } else {
          setFeedback(null);
        }
      }
    },
    [recordAttempt, markSuccess],
  );

  const resetFlowPath = useCallback(() => {
    const cur = latestRef.current;
    if (cur.finalized) return;
    const ex = cur.exercise;
    if (ex.moduleId !== "flow12") return;
    const s = ex.history[ex.cursor];
    if (s.path.length <= 1) return;
    const nextState = { ...s, path: ["S"], pathEdges: [], used: [] };
    const nextHistory = [...ex.history.slice(0, ex.cursor + 1), nextState];
    const nextEx = { ...ex, history: nextHistory, cursor: ex.cursor + 1 };
    latestRef.current.exercise = nextEx;
    setExercise(nextEx);
    setFeedback(null);
  }, []);

  const handleVertex9 = useCallback(
    (v) => {
      const cur = latestRef.current;
      if (cur.finalized) return;
      const ex = cur.exercise;
      if (ex.moduleId === "hamilton") {
        setAnswer((prev) => prev + (prev ? " → " : "") + v);
        setFeedback(null);
        return;
      }
      if (!step9(ex.moduleId)) return;
      const s = ex.history[ex.cursor];
      const isPair =
        ["eulerize", "semi9", "cheap9"].includes(ex.moduleId) ||
        (ex.moduleId === "insert9" && ["first", "second"].includes(s.phase));
      if (isPair) {
        const nextDraft = [...cur.draft9, v];
        if (nextDraft.length < 2) {
          latestRef.current.draft9 = nextDraft;
          setDraft9(nextDraft);
          return;
        }
        latestRef.current.draft9 = [];
        setDraft9([]);
        perform9(nextDraft);
      } else {
        perform9([v]);
      }
    },
    [perform9],
  );

  const check9 = useCallback(() => {
    const cur = latestRef.current;
    const ex = cur.exercise;
    const s = ex.history[ex.cursor];
    const g = ["eulerize", "semi9"].includes(ex.moduleId)
      ? withCopies(ex.q9, s)
      : ex.q9.g;
    let ok = false;
    let text = "";

    if (["eulerize", "semi9"].includes(ex.moduleId)) {
      const result = finishEuler(ex.q9, s);
      ok = result.ok;
      text = result.text;
    } else if (step9(ex.moduleId)) {
      ok = s.done;
      text = ok ? "Všetky kroky sú správne." : "Postup ešte nie je dokončený.";
    } else if (ex.moduleId === "conditions9") {
      const expected = conditionAnswers(g);
      const mismatch = Object.keys(expected).filter(
        (k) => cur.selected.includes(k) !== expected[k],
      );
      ok = !mismatch.length;
      const cuts = cutVertices(g);
      const cycle = hamiltonPaths(g)[0];
      text =
        mismatch
          .map((k) => `${conditionLabels[k]}: ${expected[k] ? "áno" : "nie"}.`)
          .join(" ") +
        ` Stupne: ${g.vertices.map((v) => v + ": " + degree(g, v)).join(", ")}. Artikulácie: ${cuts.join(", ") || "žiadne"}. Počet komponentov: ${components(g).length}. ${cycle ? "Hamiltonovský cyklus: " + cycle.join(" → ") : "Vyčerpávajúca kontrola všetkých poradí vrcholov nenašla Hamiltonovský cyklus."}`;
    } else if (ex.moduleId === "hamilton") {
      const seq = cur.answer.split(/[\s,;→\-]+/).filter(Boolean);
      const base = ex.q9.closed ? seq.slice(0, -1) : seq;
      const missing = g.vertices.filter((v) => !base.includes(v));
      const repeated = base.filter((v, i) => base.indexOf(v) !== i);
      const bad = seq
        .slice(1)
        .flatMap((v, i) =>
          !Number.isFinite(weight(g, seq[i], v)) ? [`${seq[i]} → ${v}`] : [],
        );
      ok =
        seq.length === g.vertices.length + (ex.q9.closed ? 1 : 0) &&
        !missing.length &&
        !repeated.length &&
        !bad.length &&
        base.every((v) => g.vertices.includes(v)) &&
        (!ex.q9.closed || seq[0] === seq.at(-1));
      text = ok
        ? "Každý vrchol je navštívený práve raz."
        : `Chýbajúce vrcholy: ${missing.join(", ") || "žiadne"}. Opakované: ${repeated.join(", ") || "žiadne"}. ${bad.length ? `Neexistujúce hrany: ${bad.join(", ")}. ` : ""}${ex.q9.closed ? "Cyklus musí skončiť v štarte." : "Cesta sa nevracia do štartu."}`;
    } else {
      ok = cur.answer.trim() !== "" && Number(cur.answer) === ex.q9.number;
      const n = g.vertices.length;
      text =
        ex.moduleId === "complete9"
          ? [
              `${n}(${n}−1)/2 = ${ex.q9.number} hrán.`,
              `${n}−1 = ${ex.q9.number}.`,
              `(${n}−1)!/2 = ${ex.q9.number}; opačné smery tvoria ten istý cyklus.`,
            ][ex.q9.variant]
          : `Optimálna cena je ${ex.q9.optimum}. Cyklus: ${ex.q9.solutions.find((r) => tourCost(g, r) === ex.q9.optimum).join(" → ")}. Porovnané boli všetky poradia vrcholov.`;
    }

    setFeedback({
      ok,
      title: ok ? "Správne." : "Oprav svoju odpoveď.",
      details: [text],
    });
    recordAttempt(ok ? undefined : "error");
    if (ok) markSuccess();
    else setErrorShakeSeq((n) => n + 1);
  }, [recordAttempt, markSuccess]);

  const checkAnswer = useCallback(() => {
    const cur = latestRef.current;
    if (cur.finalized) return;
    setFeedbackRequested(false);
    const ex = cur.exercise;

    if (isCv12(ex.moduleId)) {
      const s = ex.history[ex.cursor];
      if (ex.moduleId === "matching12") {
        const res = checkMatching12(ex.q12, s);
        setFeedback(res);
        recordAttempt(res.ok ? undefined : "error");
        if (res.ok) markSuccess();
        else setErrorShakeSeq((n) => n + 1);
      }
      return;
    }

    if (isCv11(ex.moduleId)) {
      if (ex.moduleId === "trees11") {
        const expected = ex.q11.props;
        const mismatch = Object.keys(treeLabels).filter(
          (k) => cur.selected.includes(k) !== expected[k],
        );
        const ok = mismatch.length === 0;
        const g = ex.q11.g;
        const summary = `Graf má ${g.vertices.length} vrcholov, ${g.edges.length} hrán, ${expected.compCount} ${expected.compCount === 1 ? "komponent" : "komponenty"} a listy: ${expected.leaves.join(", ") || "žiadne"}.`;
        const details = ok
          ? [summary]
          : [
              ...mismatch.map(
                (k) => `${treeLabels[k]}: ${expected[k] ? "áno" : "nie"}.`,
              ),
              summary,
            ];
        setFeedback({
          ok,
          title: ok ? "Presne tak. Dobrá práca!" : "Oprav svoj výber.",
          details,
        });
        recordAttempt(ok ? undefined : "error");
        if (ok) markSuccess();
        else setErrorShakeSeq((n) => n + 1);
      }
      return;
    }

    if (isCv10(ex.moduleId)) {
      const s = ex.history[ex.cursor];
      if (ex.moduleId === "digraph10") {
        const ok =
          cur.answer.trim() !== "" && Number(cur.answer) === ex.q10.answer;
        setFeedback({
          ok,
          title: ok ? "Presne tak. Dobrá práca!" : "Ešte to skús prepočítať.",
          details: [ex.q10.explain],
        });
        recordAttempt(ok ? undefined : "error");
        if (ok) markSuccess();
        else setErrorShakeSeq((n) => n + 1);
        return;
      }
      if (s.phase === "relax" || s.phase === "ct") {
        perform10Relax(cur.answer, false);
      } else if (!s.done) {
        setErrorShakeSeq((n) => n + 1);
        setFeedback({
          ok: false,
          title: "Vyber vrchol.",
          details: [
            ex.moduleId === "cpm10"
              ? "Klikni na ďalší vrchol kritickej cesty s maximálnym ct(v)."
              : ex.moduleId === "dtsp10"
                ? "Klikni na nenavštívený vrchol s najlacnejšou vychádzajúcou šípkou."
                : "Klikni na neuzavretý vrchol s najmenšou aktuálnou vzdialenosťou d(v).",
          ],
        });
      }
      return;
    }

    if (isCv9(ex.moduleId)) {
      check9();
      return;
    }

    const g = ex.baseGraph;
    let details = [];
    let correct = true;

    if (ex.moduleId === "types" || ex.moduleId === "walk") {
      const expected =
        ex.moduleId === "types" ? properties(g) : walkInfo(g, ex.sequence);
      const keys =
        ex.moduleId === "types"
          ? Object.keys(labels).filter(
              (k) =>
                !g.directed ||
                !["euler", "semi", "complete", "completeBipartite"].includes(k),
            )
          : Object.keys(walkLabels);
      for (const key of keys) {
        if (cur.selected.includes(key) !== expected[key]) {
          correct = false;
          details.push(
            `${labels[key] || walkLabels[key]}: ${expected[key] ? "áno" : "nie"}. ${ex.moduleId === "types" ? explainProperty(g, key) : explainWalk(ex.sequence, key, expected)}`,
          );
        }
      }
    } else if (ex.moduleId === "degree") {
      const n = degree(g, ex.focusVertex);
      correct = cur.answer !== "" && Number(cur.answer) === n;
      details = [
        `deg(${ex.focusVertex}) = ${n}. Incidentné hrany: ${
          incident(g, ex.focusVertex)
            .map(
              (e) =>
                `${e.a}–${e.b}${e.a === e.b ? " (slučka: +2)" : " (+1)"}`,
            )
            .join(", ") || "žiadne (+0)"
        }.`,
      ];
    } else if (ex.moduleId === "counts") {
      const task = getCountTask(g, ex.focusVertex, ex.countVariant);
      correct = cur.answer !== "" && Number(cur.answer) === task.value;
      details = [task.explanation];
    } else if (ex.moduleId === "cost") {
      const { cost, detail } = buildWalkCostDetails(g, ex.sequence);
      correct = cur.answer !== "" && Number(cur.answer) === cost;
      details = [detail];
    } else {
      const seq = parseVertexSequence(cur.answer);
      const info = walkInfo(g, seq);
      correct =
        info.trail &&
        info.used.length === g.edges.length &&
        (ex.moduleId !== "hierholzer" || info.circuit);
      if (!correct) {
        details.push(
          info.missing.length
            ? `Neexistujúce prechody: ${info.missing.join(", ")}.`
            : info.repeated.length
              ? `Opakované hrany: ${info.repeated.join(", ")}.`
              : `Použil si ${new Set(info.used).size} z ${g.edges.length} hrán. ${ex.moduleId === "hierholzer" ? "Okruh musí skončiť v štarte." : ""}`,
        );
      }
      if (correct && ex.moduleId === "fleury") {
        let s = initialAlgorithm(g);
        for (const v of seq) {
          const action =
            s.at === null
              ? { type: "vertex", v }
              : {
                  type: "edge",
                  id: incident(g, s.at, s.used).find((e) => other(e, s.at) === v)
                    ?.id,
                };
          const r = algorithmAction(g, s, action, "fleury");
          if (r.error) {
            correct = false;
            details = [r.error];
            break;
          }
          s = r.state;
        }
      }
    }

    const nextFeedback = {
      ok: correct,
      title: correct ? "Presne tak. Dobrá práca!" : "Ešte to skús upraviť.",
      details: correct
        ? [
            cur.trainingMode === "learning"
              ? "Správne. Pokračuj zatvorením vysvetlenia alebo tlačidlom Ďalší príklad."
              : "Správne. Pokračujeme ďalším príkladom…",
          ]
        : details,
    };

    if (correct) {
      setFeedback(nextFeedback);
      markSuccess();
    } else {
      recordAttempt("error");
      setErrorShakeSeq((n) => n + 1);
      if (ex.moduleId === "types") {
        nextFeedback.title = "Tentoraz nesprávne. Pozri si vysvetlenie.";
        setFeedback(nextFeedback);
        advanceAfterFeedback(4500);
      } else {
        setFeedback(nextFeedback);
      }
    }
  }, [perform10Relax, check9, markSuccess, recordAttempt, advanceAfterFeedback]);

  const requestHint = useCallback(() => {
    const cur = latestRef.current;
    if (cur.finalized) return;
    setFeedbackRequested(true);
    const ex = cur.exercise;
    const isAlgo = ["fleury", "hierholzer"].includes(ex.moduleId);
    const s = ex.history[ex.cursor];
    if (!(isAlgo && cur.mode === "steps" && s.done)) recordAttempt("hint");

    if (isCv12(ex.moduleId)) {
      if (s.done) return;
      const h = hint12(ex.q12, s);
      if (!h) {
        if (ex.moduleId === "matching12") {
          setFeedback({
            ok: true,
            title: "Párovanie je už maximálne.",
            details: ["Žiadna augmentujúca cesta už neexistuje. Klikni na Skontrolovať."],
          });
        }
        return;
      }
      if (h.type === "vertex") {
        perform12Vertex(h.v, true);
      } else if (h.type === "reset-and-vertex") {
        const resetState = { ...s, path: ["S"], pathEdges: [], used: [] };
        const r = action12Flow(ex.q12, resetState, h.v);
        if (!r.error) {
          const nextHistory = [...ex.history.slice(0, ex.cursor + 1), r.state];
          const nextEx = { ...ex, history: nextHistory, cursor: ex.cursor + 1 };
          latestRef.current.exercise = nextEx;
          setExercise(nextEx);
          setFeedback({
            ok: true,
            title: `Nápoveda: nová zlepšujúca cesta cez ${h.v}.`,
            details: [r.note],
          });
        }
      } else if (h.type === "augment") {
        latestRef.current.draft9 = [];
        setDraft9([]);
        const nextState = { ...s, used: h.nextUsed, done: false };
        const nextHistory = [...ex.history.slice(0, ex.cursor + 1), nextState];
        const nextEx = { ...ex, history: nextHistory, cursor: ex.cursor + 1 };
        latestRef.current.exercise = nextEx;
        setExercise(nextEx);
        setFeedback({
          ok: true,
          title: "Nápoveda použila augmentujúcu cestu.",
          details: [
            `Cesta ${h.vertices.join(" – ")} zväčšila párovanie na |M| = ${h.nextUsed.length}.`,
          ],
        });
      }
      return;
    }

    if (isCv11(ex.moduleId)) {
      if (ex.moduleId === "trees11") {
        const p = ex.q11.props;
        const g = ex.q11.g;
        setFeedback({
          ok: true,
          title: "Nápoveda",
          details: [
            `Graf má ${g.vertices.length} vrcholov, ${g.edges.length} hrán a ${p.compCount} ${p.compCount === 1 ? "komponent" : "komponenty"}. Ak platí |E| = |V| − počet komponentov, graf je acyklický (les).`,
          ],
        });
        return;
      }
      if (s.done) return;
      const h = hint11(ex.q11, s);
      if (!h) return;
      latestRef.current.draft9 = [];
      setDraft9([]);
      if (h.type === "edge") perform11Edge(h.vs, true);
      else perform11Vertex(h.v, true);
      return;
    }

    if (isCv10(ex.moduleId)) {
      if (ex.moduleId === "digraph10") {
        setFeedback({
          ok: true,
          title: "Nápoveda",
          details: [
            ex.q10.variant === 0
              ? `Spočítaj šípky, ktorých hrot končí vo vrchole ${ex.q10.focus}.`
              : ex.q10.variant === 1
                ? `Spočítaj šípky, ktoré začínajú vo vrchole ${ex.q10.focus}.`
                : ex.q10.variant === 2
                  ? `Sčítaj šípky vchádzajúce aj vychádzajúce pri vrchole ${ex.q10.focus}.`
                  : `V každom digrafe platí ∑deg⁺(x) = ∑deg⁻(x) = celkový počet šípok |A|.`,
          ],
        });
        return;
      }
      if (s.done) return;
      const h = hint10(ex.q10, s);
      if (!h) return;
      if (h.type === "pick") perform10Pick(h.v, true);
      else perform10Relax(String(h.value), true);
      return;
    }

    if (isCv9(ex.moduleId)) {
      if (step9(ex.moduleId)) {
        if (s.done) return;
        const action = hint9(ex.q9, s);
        if (action) {
          latestRef.current.draft9 = [];
          setDraft9([]);
          perform9(action, true);
        } else {
          setFeedback({
            ok: true,
            title: "Parita už spĺňa cieľ.",
            details: ["Skontroluj cenu a potvrď výsledok tlačidlom Skontrolovať."],
          });
        }
        return;
      }
      if (ex.moduleId === "hamilton") {
        const seq = cur.answer.split(/[\s,;→\-]+/).filter(Boolean);
        const candidates =
          ex.q9.closed && seq.length
            ? ex.q9.solutions.map((r) => {
                const base = r.slice(0, -1);
                const idx = base.indexOf(seq[0]);
                if (idx < 0) return r;
                const rotated = [...base.slice(idx), ...base.slice(0, idx)];
                return [...rotated, rotated[0]];
              })
            : ex.q9.solutions;
        const solution = candidates.find((r) => seq.every((v, i) => r[i] === v));
        if (solution && seq.length < solution.length) {
          setAnswer(solution.slice(0, seq.length + 1).join(" → "));
          setFeedback(null);
        } else {
          setErrorShakeSeq((n) => n + 1);
          setFeedback({
            ok: false,
            title: "Skús sa vrátiť.",
            details: [
              "Tento začiatok už nemožno doplniť na požadovanú prechádzku, alebo je už hotová.",
            ],
          });
        }
        return;
      }
      const g = ex.q9.g;
      setFeedback({
        ok: true,
        title: "Nápoveda",
        details: [
          ex.moduleId === "complete9"
            ? [
                "Použi n(n−1)/2.",
                "V kompletnom grafe susedíš so všetkými ostatnými.",
                "Zafixuj štart. Zvyšné poradia vydeľ dvoma za opačný smer.",
              ][ex.q9.variant]
            : ex.moduleId === "conditions9"
              ? `Stupne: ${g.vertices.map((v) => v + ": " + degree(g, v)).join(", ")}. Diracov prah je ${g.vertices.length}/2. Je postačujúci, nie nutný.`
              : `Najlacnejší cyklus má cenu ${ex.q9.optimum}. Skús spočítať cenu rôznych poradí; heuristický výsledok nemusí byť optimálny.`,
        ],
      });
      return;
    }

    const g = ex.baseGraph;
    if (isAlgo && cur.mode === "steps") {
      if (!s.done) performCv8Action(hintAction(g, s, ex.moduleId), true);
      return;
    }
    if (isAlgo) {
      let sim = initialAlgorithm(g);
      const parts = parseVertexSequence(cur.answer);
      for (const v of parts) {
        const action =
          sim.at === null
            ? { type: "vertex", v }
            : {
                type: "edge",
                id: incident(g, sim.at, sim.used).find(
                  (e) => other(e, sim.at) === v,
                )?.id,
              };
        const r = algorithmAction(g, sim, action, "fleury");
        if (r.error) {
          setErrorShakeSeq((n) => n + 1);
          setFeedback({
            ok: false,
            title: "Najprv oprav zadaný postup.",
            details: [r.error],
          });
          return;
        }
        sim = r.state;
      }
      if (!sim.done) {
        const a = hintAction(g, sim, "fleury");
        const r = algorithmAction(g, sim, a, "fleury");
        const nextAns = r.state.route.join(" → ");
        setAnswer(nextAns);
        setFeedback({ ok: true, title: "Doplnený jeden krok", details: [nextAns] });
      }
      return;
    }

    const info = walkInfo(g, ex.sequence);
    setFeedback({
      ok: true,
      title: "Malé nasmerovanie",
      details: [
        ex.moduleId === "counts"
          ? getCountTask(g, ex.focusVertex, ex.countVariant).hint
          : ex.moduleId === "types"
            ? `${explainProperty(g, "connected")} Stupne: ${g.vertices.map((v) => `${v}: ${degree(g, v)}`).join(", ")}.`
            : ex.moduleId === "degree"
              ? `Pri ${ex.focusVertex} nájdeš ${incident(g, ex.focusVertex).length} hrán. Každú slučku počítaj dvakrát.`
              : ex.moduleId === "walk"
                ? `Porovnaj opakovania: ${info.repeated.length ? `hrana ${info.repeated[0]} sa opakuje` : "žiadna hrana sa neopakuje"}. Štart ${ex.sequence[0]}, koniec ${ex.sequence.at(-1)}.`
                : "Prejdi postupne zadanú sekvenciu a spočítaj čísla na hranách. Opakované prechody započítaj znova.",
      ],
    });
  }, [
    recordAttempt,
    perform12Vertex,
    perform11Edge,
    perform11Vertex,
    perform10Pick,
    perform10Relax,
    perform9,
    performCv8Action,
  ]);

  const dismissFeedback = useCallback(() => {
    const cur = latestRef.current;
    if (cur.finalized && cur.trainingMode === "learning") {
      nextExercise();
      return;
    }
    setFeedback(null);
  }, [nextExercise]);

  const selectModule = useCallback(
    (id) => {
      setMenuOpen(false);
      startFresh({ moduleId: id, clearHash: true });
    },
    [startFresh],
  );

  const navigateHash = useCallback((nextHash) => {
    setMenuOpen(false);
    const normalized = nextHash.startsWith("#") ? nextHash : `#${nextHash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setHash(normalized);
    }
  }, []);

  const selectLevel = useCallback(
    (nextLevel, navigation = "push") => {
      startFresh({ level: nextLevel, navigation });
    },
    [startFresh],
  );

  const toggleOption = useCallback((key) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key],
    );
    setFeedback(null);
  }, []);

  const stepBack = useCallback(() => {
    clearTimeout(completionTimerRef.current);
    setFinalized(false);
    latestRef.current.finalized = false;
    setExercise((prev) =>
      prev.cursor > 0 ? { ...prev, cursor: prev.cursor - 1 } : prev,
    );
    setDraft9([]);
    setAnswer("");
    setFeedback(null);
  }, []);

  const stepForward = useCallback(() => {
    setExercise((prev) =>
      prev.cursor < prev.history.length - 1
        ? { ...prev, cursor: prev.cursor + 1 }
        : prev,
    );
    setDraft9([]);
    setAnswer("");
    setFeedback(null);
  }, []);

  const jumpHistory = useCallback((idx) => {
    clearTimeout(completionTimerRef.current);
    setFinalized(false);
    latestRef.current.finalized = false;
    setExercise((prev) => ({ ...prev, cursor: idx }));
    setFeedback(null);
  }, []);

  const setFolderOpen = useCallback(
    (folderId, open) => {
      setFolders((prev) => {
        if (prev[folderId] === open) return prev;
        const next = { ...prev, [folderId]: open };
        latestRef.current.folders = next;
        persistState({ folders: next });
        return next;
      });
    },
    [persistState],
  );

  const updateSetting = useCallback(
    (key, value) => {
      if (key === "theme") {
        setThemeState(value);
        latestRef.current.theme = value;
        applyThemeInstant(value);
        persistState({ theme: value });
      } else if (key === "personalization") {
        const nextVal = value === "on";
        setPersonalizationState(nextVal);
        latestRef.current.personalization = nextVal;
        persistState({ personalization: nextVal });
      } else if (key === "trainingMode") {
        setTrainingModeState(value);
        latestRef.current.trainingMode = value;
        setFeedback(null);
        setFeedbackRequested(false);
        persistState({ trainingMode: value });
      } else if (key === "level") {
        selectLevel(value, "replace");
      }
    },
    [persistState, selectLevel],
  );

  const importBackupData = useCallback(
    (rawObject) => {
      const backup = validateBackup(
        rawObject,
        ALL_MODULES.map((m) => m.id),
      );
      latestRef.current.attempts = backup.attempts;
      latestRef.current.progress = backup.progress;
      setAttempts(backup.attempts);
      setProgress(backup.progress);
      activeAttemptRef.current = null;
      persistState({
        attempts: backup.attempts,
        progress: backup.progress,
      });
      return backup.attempts.length;
    },
    [persistState],
  );

  const handleGraphVertexClick = useCallback(
    (vertex) => {
      const cur = latestRef.current;
      const ex = cur.exercise;
      const isAlgo = ["fleury", "hierholzer"].includes(ex.moduleId);
      if (isCv12(ex.moduleId)) {
        perform12Vertex(vertex);
      } else if (isCv11(ex.moduleId)) {
        perform11Vertex(vertex);
      } else if (isCv10(ex.moduleId)) {
        if (ex.moduleId !== "digraph10") perform10Pick(vertex);
      } else if (isAlgo && cur.mode === "steps") {
        performCv8Action({ type: "vertex", v: vertex });
      } else if (isCv9(ex.moduleId)) {
        handleVertex9(vertex);
      } else if (isAlgo) {
        setAnswer((prev) => prev + (prev ? " → " : "") + vertex);
      }
    },
    [
      perform12Vertex,
      perform11Vertex,
      perform10Pick,
      performCv8Action,
      handleVertex9,
    ],
  );

  const updateMatrixNote = useCallback((key, val) => {
    setMatrixNotes((prev) => ({ ...prev, [key]: val }));
  }, []);

  const currentPresentation = getPresentationFor(exercise.moduleId);
  const currentModule = getModuleFor(exercise.moduleId);
  const totalSolved = useMemo(
    () => Object.values(progress).reduce((a, b) => a + b, 0),
    [progress],
  );

  return {
    hash,
    theme,
    trainingMode,
    personalization,
    progress,
    attempts,
    folders,
    statsLimit,
    setStatsLimit,
    exercise,
    activeGraph,
    currentState,
    currentPresentation,
    currentModule,
    algo,
    mode,
    setMode: (nextMode) => {
      setMode(nextMode);
      setFeedback(null);
    },
    menuOpen,
    setMenuOpen,
    sidebarCollapsed,
    toggleSidebar,
    graphZoom,
    setGraphZoom,
    helpOpen,
    setHelpOpen,
    matrixMode,
    toggleMatrixMode: () => setMatrixMode((m) => !m),
    cv10MatrixMode,
    toggleCv10MatrixMode: () => setCv10MatrixMode((m) => !m),
    matrixNotes,
    updateMatrixNote,
    selected,
    toggleOption,
    answer,
    setAnswer,
    draft9,
    feedback,
    feedbackRequested,
    awarded,
    finalized,
    totalSolved,
    errorShakeSeq,
    exerciseSeq,
    nextExercise,
    selectModule,
    navigateHash,
    selectLevel,
    checkAnswer,
    requestHint,
    dismissFeedback,
    performCv8Action,
    handleVertex9,
    perform10Pick,
    perform10Relax,
    perform11Vertex,
    perform12Vertex,
    resetFlowPath,
    handleGraphVertexClick,
    stepBack,
    stepForward,
    jumpHistory,
    setFolderOpen,
    updateSetting,
    importBackupData,
  };
}
