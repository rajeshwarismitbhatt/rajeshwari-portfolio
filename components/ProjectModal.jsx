"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  Cloud,
  Code2,
  Database,
  Gauge,
  History,
  Layers,
  Map,
  RefreshCw,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";
import ArchitectureFlow from "@/components/ArchitectureFlow";

const iconMap = {
  DatabaseZap: Database,
  Gauge,
  BarChart3,
  History,
  Cloud,
  Layers,
  Code2,
  Workflow,
  Database,
  RefreshCw,
  Boxes,
  ShieldCheck,
  Map,
  Check,
};

const accentStyles = {
  cyan: {
    orb: "bg-aqua/15",
    icon: "border-aqua/25 bg-gradient-to-br from-aqua/20 to-iris/10 text-aqua",
    line: "from-aqua/70 via-iris/30 to-transparent",
    metric: "text-aqua",
  },
  violet: {
    orb: "bg-violet-400/15",
    icon: "border-violet-400/25 bg-gradient-to-br from-violet-400/20 to-iris/10 text-violet-200",
    line: "from-violet-400/70 via-iris/30 to-transparent",
    metric: "text-violet-200",
  },
  blue: {
    orb: "bg-blue-400/15",
    icon: "border-blue-400/25 bg-gradient-to-br from-blue-400/20 to-iris/10 text-blue-200",
    line: "from-blue-400/70 via-iris/30 to-transparent",
    metric: "text-blue-200",
  },
  indigo: {
    orb: "bg-indigo-400/15",
    icon: "border-indigo-400/25 bg-gradient-to-br from-indigo-400/20 to-iris/10 text-indigo-200",
    line: "from-indigo-400/70 via-iris/30 to-transparent",
    metric: "text-indigo-200",
  },
};

export default function ProjectModal({ project, onClose }) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    panelRef.current?.scrollTo({ top: 0 });

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, true);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [project, onClose]);

  if (typeof document === "undefined" || !project) return null;

  const Icon = iconMap[project.icon] ?? Layers;
  const styles = accentStyles[project.accent] ?? accentStyles.violet;
  const titleId = `project-title-${project.id}`;
  const descriptionId = `project-summary-${project.id}`;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
        <motion.div
          aria-hidden="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-ink/85 backdrop-blur-md"
        />

        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          initial={
            reduceMotion ? false : { opacity: 0, y: 46, scale: 0.985 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.99 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-h-[93dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-white/10 bg-midnight shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] sm:max-h-[90dvh] sm:rounded-[1.75rem]"
        >
          <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.07] bg-midnight/90 px-5 py-3.5 backdrop-blur-xl sm:px-7">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
              Case study · {project.number}
            </span>
            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close case study"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative overflow-hidden px-5 pb-7 pt-7 sm:px-8">
            <div
              aria-hidden="true"
              className={`absolute -right-24 -top-28 h-64 w-64 rounded-full blur-3xl ${styles.orb}`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${styles.line}`}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.15em] text-slate-400">
                  {project.kind}
                </span>
                <span className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-[10px] text-slate-500">
                  {project.client}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${styles.icon}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id={titleId}
                    className="text-balance font-display text-[clamp(1.45rem,3.5vw,2.15rem)] font-semibold leading-tight tracking-[-0.025em] text-white"
                  >
                    {project.title}
                  </h2>
                </div>
              </div>

              <p
                id={descriptionId}
                className="mt-4 max-w-2xl text-pretty text-[13.5px] leading-6 text-slate-400 sm:text-[14px] sm:leading-7"
              >
                {project.summary}
              </p>

              {project.metric ? (
                <div className="mt-5 inline-flex items-baseline gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                  <span
                    className={`font-display text-2xl font-semibold tracking-tight ${styles.metric}`}
                  >
                    {project.metric.value}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
                    {project.metric.label}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid gap-7 border-t border-white/[0.07] px-5 py-7 sm:px-8 md:grid-cols-2">
            <section aria-label="The challenge">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                01 — Challenge
              </p>
              <p className="mt-3 text-pretty text-[13px] leading-6 text-slate-400">
                {project.challenge}
              </p>
            </section>
            <section aria-label="The solution">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                02 — Solution
              </p>
              <p className="mt-3 text-pretty text-[13px] leading-6 text-slate-400">
                {project.solution}
              </p>
            </section>
          </div>

          <div className="border-t border-white/[0.07] px-5 py-7 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                  03 — Architecture
                </p>
                <h3 className="mt-2 font-display text-lg font-medium tracking-tight text-white">
                  How the solution fits together
                </h3>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                Interactive
              </span>
            </div>
            <div className="mt-4">
              <ArchitectureFlow
                nodes={project.architecture}
                accent={project.accent}
              />
            </div>
          </div>

          <div className="grid gap-7 border-t border-white/[0.07] px-5 py-7 sm:px-8 md:grid-cols-[0.85fr_1.15fr]">
            <section aria-label="Technologies used">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                04 — Technologies
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[10.5px] text-slate-400"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Outcomes">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                05 — Outcomes
              </p>
              <ul className="mt-3 space-y-2.5">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2.5">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-aqua/20 bg-aqua/10">
                      <Check className="h-2.5 w-2.5 text-aqua" aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] leading-5 text-slate-300">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/[0.07] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-md font-mono text-[7.5px] uppercase leading-4 tracking-[0.12em] text-slate-600">
              Work delivered at Capgemini. Client-sensitive details and figures
              beyond those stated are intentionally omitted.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[12px] font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              Close case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
    </div>,
    document.body
  );
}
