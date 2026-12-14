"use client";

import { useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  Cloud,
  Code2,
  Layers3,
  RefreshCw,
  Workflow,
} from "lucide-react";

const nodes = [
  {
    label: "Salesforce",
    meta: "Source",
    icon: Cloud,
    color: "text-aqua",
    position: "left-[14%] top-[12%]",
  },
  {
    label: "S/4HANA",
    meta: "ERP source",
    icon: Boxes,
    color: "text-sky-300",
    position: "right-[14%] top-[12%]",
  },
  {
    label: "SQL Delta",
    meta: "Incremental",
    icon: Code2,
    color: "text-violet-300",
    position: "left-[14%] bottom-[12%]",
  },
  {
    label: "SAC",
    meta: "Analytics",
    icon: BarChart3,
    color: "text-indigo-300",
    position: "right-[14%] bottom-[12%]",
  },
];

const paths = [
  "M50 40 C39 32 27 22 14 12",
  "M50 40 C61 32 73 22 86 12",
  "M50 60 C39 68 27 78 14 88",
  "M50 60 C61 68 73 78 86 88",
];

const particleColors = ["#22d3ee", "#a78bfa", "#60a5fa", "#818cf8"];
const durations = ["4.6s", "5.4s", "5s", "6s"];

export default function DataArchitecture() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="Abstract architecture visualization: Salesforce, SAP S/4HANA, SQL delta views and SAP Analytics Cloud connected through a governed SAP Datasphere data layer."
      className="relative mx-auto aspect-square w-full max-w-[35rem]"
    >
      <div aria-hidden="true" className="absolute inset-[6%]">
        <div className="absolute inset-0 rounded-full bg-aurora/12 blur-3xl" />
        <div className="absolute left-[18%] top-[16%] h-24 w-24 rounded-full bg-aqua/18 blur-2xl animate-float-slow" />
        <div
          className="absolute bottom-[18%] right-[12%] h-28 w-28 rounded-full bg-iris/20 blur-2xl animate-float-slow"
          style={{ animationDelay: "-3s" }}
        />
        <div className="bg-dots mask-fade absolute inset-0 opacity-50" />

        <div className="orbit-ring absolute inset-[7%] animate-spin-slow">
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/80 shadow-[0_0_14px_4px_rgba(34,211,238,0.3)]" />
          <span className="absolute bottom-[18%] right-[8%] h-1 w-1 rounded-full bg-violet-300/70" />
        </div>
        <div className="orbit-ring absolute inset-[17%] animate-spin-reverse opacity-70">
          <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-indigo-300/70" />
        </div>

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="node-link" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.55" />
            </linearGradient>
            <filter id="particle-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {paths.map((path) => (
            <g key={path}>
              <path
                d={path}
                stroke="rgba(148,163,184,0.16)"
                strokeWidth="0.45"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={path}
                stroke="url(#node-link)"
                strokeWidth="0.7"
                vectorEffect="non-scaling-stroke"
                className="flow-line"
              />
            </g>
          ))}

          {!reduceMotion &&
            paths.map((path, index) => (
              <circle
                key={`particle-${path}`}
                r="0.85"
                fill={particleColors[index]}
                filter="url(#particle-glow)"
              >
                <animateMotion
                  dur={durations[index]}
                  begin={`${index * 0.8}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </circle>
            ))}
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="animate-float-slow absolute bottom-[7%] left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="glass-panel flex items-center gap-2 rounded-full px-3 py-1.5 shadow-lg shadow-black/20">
          <Workflow className="h-3 w-3 text-violet-300" />
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">
            Task chain · Automated
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[2%] hidden justify-center sm:flex"
      >
        <div className="glass-panel flex items-center gap-2 rounded-full px-3 py-1.5">
          <RefreshCw className="h-3 w-3 text-aqua" />
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">
            Replication flow · Active
          </span>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </div>
      </div>

      {nodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            aria-hidden="true"
            className={`absolute ${node.position} z-20 ${
              node.position.includes("right")
                ? "translate-x-1/2"
                : "-translate-x-1/2"
            } -translate-y-1/2`}
          >
            <div className="glass-panel flex items-center gap-2 rounded-xl px-2 py-1.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] transition-colors duration-300 hover:border-white/20 sm:gap-2.5 sm:rounded-2xl sm:px-3 sm:py-2.5">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.05] sm:h-7 sm:w-7 sm:rounded-lg">
                <Icon className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${node.color}`} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="whitespace-nowrap text-[9px] font-medium text-slate-100 sm:text-[11px]">
                  {node.label}
                </span>
                <span className="hidden font-mono text-[7px] uppercase tracking-[0.14em] text-slate-500 sm:block">
                  {node.meta}
                </span>
              </span>
            </div>
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-10 w-[44%] max-w-[15rem] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-aurora/25 via-iris/10 to-aqua/20 blur-2xl" />
        <div className="gradient-border glass-panel-strong relative rounded-[1.4rem] px-3 py-4 text-center shadow-[0_24px_70px_-24px_rgba(99,102,241,0.75)] sm:rounded-[1.75rem] sm:px-5 sm:py-6">
          <div className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-aurora to-iris shadow-[0_0_22px_-2px_rgba(139,92,246,0.7)] sm:h-10 sm:w-10 sm:rounded-xl">
            <Layers3 className="h-4 w-4 text-white sm:h-5 sm:w-5" />
          </div>
          <p className="mt-2.5 font-mono text-[6.5px] uppercase tracking-[0.22em] text-aqua/80 sm:mt-4 sm:text-[8px]">
            Unified data layer
          </p>
          <p className="mt-1 font-display text-[13px] font-semibold tracking-tight text-white sm:text-base">
            SAP Datasphere
          </p>
          <div className="mt-2 hidden flex-wrap justify-center gap-1 sm:mt-3.5 sm:flex">
            {["Spaces", "Models", "Views"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-1.5 sm:mt-3">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            <span className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-slate-500 sm:text-[7.5px]">
              Governed access
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
