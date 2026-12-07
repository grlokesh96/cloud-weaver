import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Timer, ShieldAlert, FileCheck, Fingerprint, ShieldCheck, Rocket, GitPullRequest, History, Activity, Gauge, GitCommitHorizontal, Workflow, Layers, Shield } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { stageMatchesQuery, toolMatches } from "@/lib/pipeline-search";
import { HiOutlineX, HiOutlineSearch, HiOutlinePlay, HiOutlinePause, HiOutlineRefresh, HiCheck, HiX } from "react-icons/hi";

import {
  PIPELINE_STAGES, PIPELINE_TOOL_COUNT, PIPELINE_FILTERS, PIPELINE_STATS,
  type PipelineStage, type StageCategory, type Tool,
} from "@/lib/pipeline-data";

const metricIcons = { CircleCheck, Timer, ShieldAlert, FileCheck, Fingerprint, ShieldCheck, Rocket, GitPullRequest, History, Activity, Gauge, GitCommitHorizontal };

type Status = "waiting" | "running" | "success" | "failed" | "retrying" | "skipped";

const statusStyle: Record<Status, { ring: string; dot: string; label: string; glow: string }> = {
  waiting:  { ring: "border-foreground/10",         dot: "bg-foreground/30",                    label: "Idle",     glow: "" },
  running:  { ring: "border-cyan-400/60",      dot: "bg-cyan-300 animate-pulse",      label: "Running",  glow: "shadow-[0_0_40px_-8px_rgba(34,211,238,0.55)]" },
  success:  { ring: "border-emerald-400/60",   dot: "bg-emerald-400",                 label: "Passed",   glow: "shadow-[0_0_40px_-10px_rgba(52,211,153,0.55)]" },
  failed:   { ring: "border-rose-400/70",      dot: "bg-rose-400",                    label: "Failed",   glow: "shadow-[0_0_40px_-10px_rgba(244,63,94,0.55)]" },
  retrying: { ring: "border-amber-400/70",     dot: "bg-amber-300 animate-pulse",     label: "Retrying", glow: "shadow-[0_0_40px_-10px_rgba(251,191,36,0.55)]" },
  skipped:  { ring: "border-foreground/10 opacity-40", dot: "bg-foreground/20",                 label: "Skipped",  glow: "" },
};

/** Official brand logo tile — SVG when available, monogram fallback with brand color. */
function LogoTile({ tool, size = 30, highlight }: { tool: Tool; size?: number; highlight?: "match" | "dim" }) {
  const Icon = tool.icon;
  const tileStyle = {
    "--pipeline-logo-size": `${size}px`,
    "--pipeline-tool-brand": tool.color,
  } as CSSProperties;
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      title={tool.name}
      role="img"
      aria-label={tool.name}
      className={`pipeline-logo-tile group/logo relative grid shrink-0 place-items-center rounded-lg border transition-all ${highlight === "match" ? "ring-2 ring-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.4)]" : highlight === "dim" ? "opacity-40" : ""}`}
      style={tileStyle}
    >
      {/* brand-color glow on hover */}
      <span
        className="pipeline-logo-glow pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
      />
      {tool.img ? (
        <img src={tool.img} alt="" aria-hidden loading="lazy" decoding="async" className="pipeline-logo-image rounded-[3px] object-contain" />
      ) : Icon ? (
        <Icon aria-hidden className="pipeline-logo-icon" />
      ) : (
        <span className="font-mono text-xs font-bold text-foreground">
          {tool.mono ?? tool.name.slice(0, 2).toUpperCase()}
        </span>
      )}
    </motion.div>

  );
}

type Density = "compact" | "comfortable";

export function Pipeline() {
  const [filter, setFilter] = useState<(typeof PIPELINE_FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<PipelineStage | null>(null);
  const [density, setDensity] = useState<Density>("compact");
  const [statuses, setStatuses] = useState<Record<string, Status>>(
    () => Object.fromEntries(PIPELINE_STAGES.map(s => [s.id, "waiting" as Status]))
  );
  const [retried, setRetried] = useState<Record<string, boolean>>({});
  const [running, setRunning] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const [announce, setAnnounce] = useState("");
  const timerRef = useRef<number | null>(null);
  const idxRef = useRef(0);
  const retryRef = useRef<Record<string, number>>({});
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const startBtnRef = useRef<HTMLButtonElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);


  const d = density === "comfortable"
    ? {
        grid: "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3",
        card: "gap-3.5 p-5",
        stageIconBox: "h-9 w-9",
        stageIconInner: "h-4.5 w-4.5",
        stageLabel: "text-[10px]",
        stageTitle: "text-[15px]",
        desc: "text-[13px] line-clamp-3",
        logoSize: 34,
        catText: "text-[10.5px] px-2 py-0.5",
      }
    : {
        grid: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
        card: "gap-2.5 p-3.5",
        stageIconBox: "h-7 w-7",
        stageIconInner: "h-3.5 w-3.5",
        stageLabel: "text-[9px]",
        stageTitle: "text-[13px]",
        desc: "text-[11.5px] line-clamp-2",
        logoSize: 28,
        catText: "text-[9.5px] px-1.5 py-0.5",
      };

  const searching = query.trim().length > 0;
  const matchesFilter = (s: PipelineStage) =>
    (filter === "All" || s.categories.includes(filter as StageCategory)) && stageMatchesQuery(s, query);
  const visibleCount = PIPELINE_STAGES.filter(matchesFilter).length;
  const uniqueToolCount = new Set(PIPELINE_STAGES.flatMap(s => s.tools.map(t => t.name))).size;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const runStage = (i: number, isRetry = false) => {
    const stage = PIPELINE_STAGES[i];
    setStatuses(prev => ({ ...prev, [stage.id]: isRetry ? "retrying" : "running" }));
    if (!isRetry) {
      cardRefs.current[i]?.scrollIntoView({
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth",
        block: "center",
      });
    }
    timerRef.current = window.setTimeout(() => {
      const attempts = (retryRef.current[stage.id] ?? 0) + (isRetry ? 0 : 1);
      retryRef.current[stage.id] = attempts;
      const baseFailRate = stage.categories.includes("Security") ? 0.32 : 0;
      const willFail = Math.random() < (isRetry ? 0.15 : baseFailRate);
      if (willFail && !isRetry) {
        setStatuses(prev => ({ ...prev, [stage.id]: "failed" }));
        setRetried(prev => ({ ...prev, [stage.id]: true }));
        timerRef.current = window.setTimeout(() => runStage(i, true), 700);
        return;
      }
      setStatuses(prev => ({ ...prev, [stage.id]: willFail ? "failed" : "success" }));
      idxRef.current = i + 1;
      timerRef.current = window.setTimeout(tick, 260);
    }, isRetry ? 620 : 520);
  };

  const tick = () => {
    const i = idxRef.current;
    if (i >= PIPELINE_STAGES.length) { setRunning(false); return; }
    runStage(i, false);
  };

  const start = () => {
    if (running) return;
    setRunning(true);
    setAnnounce("Pipeline started");
    if (idxRef.current >= PIPELINE_STAGES.length) {
      idxRef.current = 0;
      retryRef.current = {};
      setRetried({});
      setStatuses(Object.fromEntries(PIPELINE_STAGES.map(s => [s.id, "waiting" as Status])));
    }
    tick();
  };
  const pause = () => { setRunning(false); clearTimer(); setAnnounce("Pipeline paused"); };
  const reset = () => {
    pause();
    idxRef.current = 0;
    retryRef.current = {};
    setRetried({});
    setStatuses(Object.fromEntries(PIPELINE_STAGES.map(s => [s.id, "waiting" as Status])));
    setAnnounce("Pipeline reset");
  };

  useEffect(() => () => clearTimer(), []);

  // Keyboard shortcuts (page-scoped). Ignored while typing in inputs.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (active && e.key === "Escape") { setActive(null); return; }
      // Only handle shortcuts when the pipeline section is in view / focused subtree
      const inSection = gridRef.current?.closest("section")?.contains(document.activeElement ?? gridRef.current);
      if (!inSection) return;
      const key = e.key.toLowerCase();
      if (key === "p" || e.key === " ") {
        e.preventDefault();
        running ? pause() : start();
      } else if (key === "r") {
        e.preventDefault(); reset();
      } else if (key === "d") {
        e.preventDefault();
        setDensity(v => (v === "compact" ? "comfortable" : "compact"));
        setAnnounce(`Density ${density === "compact" ? "comfortable" : "compact"}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running, active, density]);

  const focusCard = (i: number) => {
    const n = PIPELINE_STAGES.length;
    const next = ((i % n) + n) % n;
    setFocusIdx(next);
    cardRefs.current[next]?.focus();
  };

  const cols = () => {
    // Approximate columns per density/breakpoint; used for up/down navigation.
    if (typeof window === "undefined") return density === "comfortable" ? 3 : 4;
    const w = window.innerWidth;
    if (density === "comfortable") return w >= 1280 ? 3 : w >= 640 ? 2 : 1;
    return w >= 1536 ? 4 : w >= 1024 ? 3 : w >= 640 ? 2 : 1;
  };

  const onCardKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = PIPELINE_STAGES.length;
    switch (e.key) {
      case "ArrowRight": e.preventDefault(); focusCard(i + 1); break;
      case "ArrowLeft":  e.preventDefault(); focusCard(i - 1); break;
      case "ArrowDown":  e.preventDefault(); focusCard(Math.min(n - 1, i + cols())); break;
      case "ArrowUp":    e.preventDefault(); focusCard(Math.max(0, i - cols())); break;
      case "Home":       e.preventDefault(); focusCard(0); break;
      case "End":        e.preventDefault(); focusCard(n - 1); break;
    }
  };


  const progress = useMemo(() => {
    const done = Object.values(statuses).filter(s => s === "success" || s === "failed").length;
    return Math.round((done / PIPELINE_STAGES.length) * 100);
  }, [statuses]);


  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      aria-describedby="pipeline-desc"
      className="section-shell"
    >
      {/* ambient cyan/indigo backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="pipeline-ambient absolute left-1/2 top-0 h-[460px] w-[1000px] -translate-x-1/2 rounded-full opacity-15 blur-3xl" />
      </div>

      {/* Screen-reader live region for simulator state */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announce}
      </div>

      <div className="section-container">
        {/* Compact platform overview — capability labels are architectural, not live status. */}
        <div className="glass rounded-xl border border-foreground/10 px-4 py-4 sm:px-5">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-primary">/ DevSecOps Pipeline</span>
          <h2 id="pipeline-heading" className="text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
            From Commit to Production — Secured, Automated, and Observable.
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:flex-wrap md:items-center md:gap-x-6 lg:gap-x-8" aria-label="DevSecOps architecture overview">
            <div className="flex min-w-0 items-center gap-2 transition-colors hover:text-foreground" aria-label={`${PIPELINE_STAGES.length} pipeline stages`}>
              <Workflow aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="font-semibold tabular-nums">{PIPELINE_STAGES.length}</span>
              <span className="text-xs text-muted-foreground">Pipeline Stages</span>
            </div>
            <div className="flex min-w-0 items-center gap-2 transition-colors hover:text-foreground" aria-label={`${PIPELINE_TOOL_COUNT} DevSecOps tools`}>
              <Layers aria-hidden="true" className="h-4 w-4 shrink-0 text-purple-400" />
              <span className="font-semibold tabular-nums">{PIPELINE_TOOL_COUNT}</span>
              <span className="text-xs text-muted-foreground">DevSecOps Tools</span>
            </div>
            <div className="flex min-w-0 items-center gap-2 transition-colors hover:text-foreground">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-green-400" />
              <span className="text-xs font-medium">Signed Artifacts</span>
            </div>
            <div className="flex min-w-0 items-center gap-2 transition-colors hover:text-foreground">
              <Shield aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="text-xs font-medium">Policy-Gated Deployments</span>
            </div>
          </div>
          <p id="pipeline-desc" className="mt-3 text-xs text-muted-foreground">
            Interactive architecture demonstration · Not connected to live production telemetry.
          </p>
        </div>

        {/* Dashboard stats */}
        <section className="mt-5" aria-label="DevSecOps metrics" aria-describedby="enterprise-dashboard-caption">
          <p id="enterprise-dashboard-caption" className="sr-only">Illustrative enterprise metrics over a 30-day reporting window; not connected to live telemetry.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {PIPELINE_STATS.map(metric => {
              const MetricIcon = metricIcons[metric.icon];
              return (
                <div key={metric.id} className="glass flex min-w-0 flex-col rounded-xl p-3 transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex items-start justify-between gap-2">
                    <MetricIcon aria-hidden className="h-5 w-5 shrink-0" style={{ color: metric.accent }} />
                  </div>
                  <div className="mt-2 break-words text-[10px] font-medium text-muted-foreground">{metric.category}</div>
                  <div className="mt-1 break-words text-xs font-medium leading-snug">{metric.label}</div>
                  <div className="mt-auto pt-2 text-lg font-semibold tabular-nums sm:text-xl" style={{ color: metric.accent }}>{metric.value}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Controls */}
        <div className="mt-6">
          <div className="relative w-full max-w-xl">
            <HiOutlineSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => { e.stopPropagation(); if (e.key === "Escape") setQuery(""); }}
              placeholder={`Search ${Math.floor(uniqueToolCount / 10) * 10}+ tools (e.g. Terraform, Argo CD, DefectDojo, Cilium)...`}
              aria-label="Search pipeline tools and stages"
              className="w-full rounded-full border border-foreground/10 bg-foreground/[0.04] py-2.5 pl-9 pr-10 text-sm text-foreground placeholder:text-muted-foreground/70 outline-hidden transition-colors focus:border-cyan-400/60 focus:bg-foreground/[0.06] [&::-webkit-search-cancel-button]:hidden"
            />
            {searching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
              >
                <HiOutlineX className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
          {searching && visibleCount === 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3 text-sm text-muted-foreground">
              <span className="min-w-0">No tools matching “{query.trim()}” found</span>
              <button type="button" onClick={() => setQuery("")} className="rounded-full border border-cyan-400/40 px-3 py-1 text-xs font-medium text-foreground hover:bg-cyan-400/10">
                Clear search
              </button>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <div
              className="flex flex-wrap gap-2"
              role="toolbar"
              aria-label="Filter stages by category"
            >
              {PIPELINE_FILTERS.map(f => {
                const count = f === "All"
                  ? PIPELINE_STAGES.length
                  : PIPELINE_STAGES.filter(s => s.categories.includes(f as StageCategory)).length;
                const isActive = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={isActive}
                    aria-label={`Filter: ${f}, ${count} stages`}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "border-primary/70 bg-primary/15 text-foreground shadow-[0_0_16px_-4px_var(--color-aurora-1)]"
                        : "border-foreground/10 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                    }`}
                  >
                    {f}
                    <span
                      aria-hidden
                      className={`rounded-full px-1.5 py-px font-mono text-[10px] tabular-nums ${
                        isActive ? "bg-primary/25 text-foreground" : "bg-foreground/[0.07] text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-muted-foreground" role="status" aria-live="polite">
              {searching
                ? `Found in ${visibleCount} of ${PIPELINE_STAGES.length} stages — others dimmed`
                : filter === "All"
                ? `Showing all ${PIPELINE_STAGES.length} stages`
                : `Showing ${visibleCount} of ${PIPELINE_STAGES.length} stages — others dimmed`}
            </p>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:flex" role="toolbar" aria-label="Pipeline simulator controls">
            {/* Density toggle */}
            <div className="glass col-span-2 inline-flex items-center justify-self-start rounded-full p-0.5 text-[11px]" role="group" aria-label="Layout density (shortcut: D)">
              {(["compact", "comfortable"] as Density[]).map(opt => (
                <button
                  key={opt}
                  onClick={() => setDensity(opt)}
                  aria-pressed={density === opt}
                  aria-label={`${opt} density`}
                  className={`rounded-full px-3 py-1 font-medium capitalize transition-colors ${
                    density === opt
                      ? "bg-foreground/10 text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="glass hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs sm:flex">
              <span className="text-muted-foreground">Progress</span>
              <div
                className="h-1.5 w-32 overflow-hidden rounded-full bg-foreground/10"
                role="progressbar"
                aria-label="Pipeline completion"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[var(--color-aurora-1)] via-[var(--color-aurora-2)] to-[var(--color-aurora-3)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.3 }}
                />
              </div>
              <span className="tabular-nums text-muted-foreground">{progress}%</span>
            </div>
            <motion.button
              ref={startBtnRef}
              onClick={running ? pause : start}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label={running ? "Pause pipeline (shortcut: P or Space)" : "Start pipeline (shortcut: P or Space)"}
              aria-keyshortcuts="P Space"
              className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-foreground px-5 text-sm font-medium text-background shadow-[0_0_0_0_rgba(255,255,255,0)] transition-shadow hover:shadow-[0_0_24px_-6px_rgba(255,255,255,0.35)] sm:w-[160px]"
            >
              {running ? <><HiOutlinePause className="h-4 w-4" aria-hidden /> Pause</> : <><HiOutlinePlay className="h-4 w-4" aria-hidden /> Start Pipeline</>}
            </motion.button>
            <button
              onClick={reset}
              aria-label="Reset pipeline (shortcut: R)"
              aria-keyshortcuts="R"
              className="glass inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs hover:bg-foreground/10"
            >
              <HiOutlineRefresh aria-hidden /> Reset
            </button>
          </div>
        </div>

        {/* Pipeline grid — logo-first cards */}
        <div
          ref={gridRef}
          className={d.grid}
          role="list"
          aria-label="DevSecOps pipeline stages. Use arrow keys to move, Enter to open details."
        >
          {PIPELINE_STAGES.map((stage, i) => {
            const status = statuses[stage.id];
            const dim = !matchesFilter(stage);
            const s = statusStyle[status];
            const StageIcon = stage.icon;
            const toolList = stage.tools.map(t => t.name).join(", ");
            const ariaLabel = `Stage ${i + 1} of ${PIPELINE_STAGES.length}: ${stage.name}. Status: ${s.label}${retried[stage.id] ? ", retried" : ""}. Tools: ${toolList}. ${stage.short} Press Enter for details.`;
            return (
              <motion.button
                key={stage.id}
                ref={el => { cardRefs.current[i] = el; }}
                layout
                onClick={() => setActive(stage)}
                onFocus={() => setFocusIdx(i)}
                onKeyDown={(e) => onCardKey(e, i)}
                tabIndex={focusIdx === i ? 0 : -1}
                role="listitem"
                aria-label={ariaLabel}
                aria-current={status === "running" ? "step" : undefined}
                whileTap={{ scale: 0.98 }}
                animate={{ opacity: dim ? 0.25 : 1, scale: dim ? 0.98 : 1 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`glass group relative flex scroll-mt-24 flex-col overflow-hidden rounded-xl border text-left transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${d.card} ${s.ring} ${s.glow}`}
              >

                {/* animated gradient border on running */}
                {status === "running" && (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-xl"
                    style={{
                      background: "conic-gradient(from var(--a,0deg), transparent 0deg, #22d3ee 60deg, transparent 120deg)",
                      WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                      WebkitMaskComposite: "xor" as any,
                      padding: 1,
                    }}
                    animate={{ ["--a" as any]: ["0deg", "360deg"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                )}

                {/* header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className={`grid ${d.stageIconBox} shrink-0 place-items-center rounded-md bg-gradient-to-br from-white/10 to-white/[0.02]`}>
                      <StageIcon className={`${d.stageIconInner} text-primary`} />
                    </div>
                    <div className="min-w-0">
                      <span className={`font-mono ${d.stageLabel} uppercase tracking-widest text-muted-foreground`}>
                        Stage {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className={`truncate ${d.stageTitle} font-semibold leading-tight`}>{stage.name}</div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {retried[stage.id] && (
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-1.5 py-[1px] text-[9px] font-medium uppercase tracking-wider text-amber-300">
                        Retry
                      </span>
                    )}
                    <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                    <span className="text-[10px] text-muted-foreground">{s.label}</span>
                  </div>
                </div>

                <p className={`${d.desc} mt-2.5 leading-snug text-muted-foreground`}>{stage.short}</p>

                {/* official logos */}
                <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:gap-1.5">
                  {stage.tools.map(t => (
                    <LogoTile key={`${stage.id}-${t.name}`} tool={t} size={d.logoSize} {...(searching && !dim ? { highlight: toolMatches(t, query) ? "match" as const : "dim" as const } : {})} />
                  ))}
                </div>

                {/* categories */}
                <div className="mt-auto flex flex-wrap gap-1 pt-2.5">
                  {stage.categories.map(c => (
                    <span key={c} className={`rounded-md border border-foreground/10 bg-foreground/5 ${d.catText} text-muted-foreground`}>
                      {c}
                    </span>
                  ))}
                </div>

                {/* status overlays */}
                {status === "running" && (
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-cyan-400/40"
                    animate={{ boxShadow: [
                      "0 0 0 0 rgba(34,211,238,0.4)",
                      "0 0 34px 4px rgba(34,211,238,0.28)",
                      "0 0 0 0 rgba(34,211,238,0.4)",
                    ] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                {status === "retrying" && (
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-amber-400/60"
                    animate={{ boxShadow: [
                      "0 0 0 0 rgba(251,191,36,0.35)",
                      "0 0 24px 3px rgba(251,191,36,0.35)",
                      "0 0 0 0 rgba(251,191,36,0.35)",
                    ] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                {status === "success" && (
                  <>
                    <motion.div
                      key={`ok-${stage.id}`}
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-emerald-400/60"
                      initial={{ boxShadow: "0 0 0 0 rgba(52,211,153,0)" }}
                      animate={{ boxShadow: [
                        "0 0 0 0 rgba(52,211,153,0.55)",
                        "0 0 34px 6px rgba(52,211,153,0.28)",
                        "0 0 0 0 rgba(52,211,153,0)",
                      ] }}
                      transition={{ duration: 1.2, times: [0, 0.4, 1] }}
                    />
                    <motion.div
                      className="pointer-events-none absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-emerald-500/90 text-background shadow-[0_0_18px_rgba(52,211,153,0.6)]"
                      initial={{ scale: 0, rotate: -30, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    >
                      <HiCheck className="h-3.5 w-3.5" strokeWidth={3} />
                    </motion.div>
                  </>
                )}
                {status === "failed" && (
                  <>
                    <motion.div
                      key={`fail-${stage.id}`}
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-rose-400/70"
                      animate={{
                        x: [0, -4, 4, -3, 3, -2, 2, 0],
                        boxShadow: [
                          "0 0 0 0 rgba(244,63,94,0.5)",
                          "0 0 30px 4px rgba(244,63,94,0.45)",
                          "0 0 18px 2px rgba(244,63,94,0.35)",
                        ],
                      }}
                      transition={{ duration: 0.55, ease: "easeInOut" }}
                    />
                    <motion.div
                      className="pointer-events-none absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-rose-500/90 text-background shadow-[0_0_18px_rgba(244,63,94,0.65)]"
                      initial={{ scale: 0, rotate: 30, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 16 }}
                    >
                      <HiX className="h-3.5 w-3.5" strokeWidth={3} />
                    </motion.div>
                  </>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex justify-end"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pipeline-drawer-title"
              aria-describedby="pipeline-drawer-desc"
              tabIndex={-1}
              ref={(el) => { el?.focus(); }}
              className="glass-strong relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-foreground/10 p-6 focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02]">
                    <active.icon className="h-5 w-5 text-primary" aria-hidden />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {active.categories.join(" · ")}
                    </div>
                    <h3 id="pipeline-drawer-title" className="text-lg font-semibold">{active.name}</h3>
                  </div>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="rounded-full p-1.5 hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  aria-label="Close details (Esc)"
                  aria-keyshortcuts="Escape"
                >
                  <HiOutlineX aria-hidden />
                </button>
              </div>

              <p id="pipeline-drawer-desc" className="mt-5 text-sm text-muted-foreground">{active.description}</p>


              <DrawerRow label="Input" value={active.input} />
              <DrawerRow label="Output" value={active.output} />

              <DrawerSection title="Toolchain">
                <div className="flex flex-wrap gap-2">
                  {active.tools.map(t => (
                    <div key={t.name} className="flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/5 px-2 py-1.5">
                      <LogoTile tool={t} size={26} />
                      <span className="text-xs">{t.name}</span>
                    </div>
                  ))}
                </div>
              </DrawerSection>

              <DrawerSection title="Best Practices">
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {active.bestPractices.map(b => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </DrawerSection>

              <DrawerSection title="Commands">
                <div className="space-y-1.5">
                  {active.commands.map(c => (
                    <pre key={c} className="overflow-x-auto rounded-lg border border-foreground/10 bg-black/40 px-3 py-2 font-mono text-xs text-foreground/90">
                      <code>$ {c}</code>
                    </pre>
                  ))}
                </div>
              </DrawerSection>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DrawerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-foreground/5 pb-2">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <span className="text-right text-sm">{value}</span>
    </div>
  );
}

function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
      {children}
    </div>
  );
}
