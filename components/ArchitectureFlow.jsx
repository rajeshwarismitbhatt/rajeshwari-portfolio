"use client";

import { Fragment, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  ChevronDown,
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
} from "lucide-react";

const iconMap = {
  Cloud,
  Layers,
  Code2,
  Workflow,
  BarChart3,
  Database,
  RefreshCw,
  Boxes,
  ShieldCheck,
  Gauge,
  History,
  Map,
  CheckCircle2,
};

const accentStyles = {
  cyan: {
    active: "border-aqua/30 bg-aqua/[0.06]",
    icon: "border-aqua/25 bg-aqua/10 text-aqua",
    chip: "border-aqua/25 bg-aqua/10 text-aqua",
  },
  violet: {
    active: "border-violet-400/30 bg-violet-400/[0.07]",
    icon: "border-violet-400/25 bg-violet-400/10 text-violet-300",
    chip: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  },
  blue: {
    active: "border-blue-400/30 bg-blue-400/[0.07]",
    icon: "border-blue-400/25 bg-blue-400/10 text-blue-300",
    chip: "border-blue-400/25 bg-blue-400/10 text-blue-300",
  },
  indigo: {
    active: "border-indigo-400/30 bg-indigo-400/[0.07]",
    icon: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
    chip: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
  },
};

export default function ArchitectureFlow({ nodes, accent = "violet" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const styles = accentStyles[accent] ?? accentStyles.violet;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-black/25 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
          <span className="h-1 w-1 rounded-full bg-aqua" />
          Solution architecture
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
          {nodes.length} stages · select to inspect
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5">
        {nodes.map((node, index) => (
          <Fragment key={node.label}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              className={`rounded-md px-1.5 py-1 text-[9.5px] font-medium transition-colors ${
                activeIndex === index
                  ? styles.chip
                  : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-200"
              }`}
            >
              {node.short}
            </button>
            {index < nodes.length - 1 ? (
              <ArrowRight
                className="h-2.5 w-2.5 shrink-0 text-slate-700"
                aria-hidden="true"
              />
            ) : null}
          </Fragment>
        ))}
      </div>

      <ol className="relative mt-5">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[15px] top-4 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent"
        />
        {nodes.map((node, index) => {
          const Icon = iconMap[node.icon] ?? Layers;
          const isOpen = activeIndex === index;
          const panelId = `arch-panel-${uid}-${index}`;
          const buttonId = `arch-button-${uid}-${index}`;

          return (
            <li key={node.label} className="relative pb-2 pl-11 last:pb-0">
              <span
                className={`absolute left-0 top-1 z-10 grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
                  isOpen
                    ? styles.icon
                    : "border-white/[0.08] bg-white/[0.03] text-slate-500"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>

              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 ${
                  isOpen
                    ? styles.active
                    : "border-white/[0.06] bg-white/[0.018] hover:border-white/10 hover:bg-white/[0.035]"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="font-mono text-[7.5px] text-slate-600">
                        0{index + 1}
                      </span>
                      <span
                        className={`text-[12px] font-medium ${
                          isOpen ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {node.label}
                      </span>
                    </span>
                    <span className="mt-0.5 block font-mono text-[7.5px] uppercase tracking-[0.14em] text-slate-500">
                      {node.meta}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-3.5 pb-1.5 pt-2 text-[11.5px] leading-5 text-slate-400">
                      {node.description}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>

      <p className="mt-3 border-t border-white/[0.05] pt-3 font-mono text-[7.5px] uppercase tracking-[0.14em] text-slate-600">
        Simplified view · reflects the delivery flow described in this case study
      </p>
    </div>
  );
}
