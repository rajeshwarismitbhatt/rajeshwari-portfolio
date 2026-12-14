"use client";

import { Fragment, useCallback, useState } from "react";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectModal from "@/components/ProjectModal";
import { projects } from "@/lib/content";

const accentStyles = {
  cyan: {
    line: "from-aqua/70 via-iris/25 to-transparent",
    orb: "bg-aqua/12",
    icon: "border-aqua/20 bg-aqua/10 text-aqua",
    arrow: "text-aqua",
    metric: "text-aqua",
    activeChip: "border-aqua/25 bg-aqua/[0.07] text-aqua",
  },
  violet: {
    line: "from-violet-400/70 via-iris/25 to-transparent",
    orb: "bg-violet-400/12",
    icon: "border-violet-400/20 bg-violet-400/10 text-violet-200",
    arrow: "text-violet-200",
    metric: "text-violet-200",
    activeChip: "border-violet-400/25 bg-violet-400/[0.07] text-violet-200",
  },
  blue: {
    line: "from-blue-400/70 via-iris/25 to-transparent",
    orb: "bg-blue-400/12",
    icon: "border-blue-400/20 bg-blue-400/10 text-blue-200",
    arrow: "text-blue-200",
    metric: "text-blue-200",
    activeChip: "border-blue-400/25 bg-blue-400/[0.07] text-blue-200",
  },
  indigo: {
    line: "from-indigo-400/70 via-iris/25 to-transparent",
    orb: "bg-indigo-400/12",
    icon: "border-indigo-400/20 bg-indigo-400/10 text-indigo-200",
    arrow: "text-indigo-200",
    metric: "text-indigo-200",
    activeChip: "border-indigo-400/25 bg-indigo-400/[0.07] text-indigo-200",
  },
};

function ProjectCard({ project, onOpen }) {
  const styles = accentStyles[project.accent] ?? accentStyles.violet;

  return (
    <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.07] bg-gradient-to-br from-white/[0.045] via-white/[0.022] to-white/[0.012] p-5 sm:p-6">
      <div
        aria-hidden="true"
        className={`absolute inset-x-8 top-0 h-px bg-gradient-to-r ${styles.line}`}
      />
      <div
        aria-hidden="true"
        className={`absolute -right-20 -top-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${styles.orb}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open case study: ${project.title}`}
        className="absolute inset-0 z-20 rounded-[1.6rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-aqua/35"
      >
        <span className="sr-only">View case study</span>
      </button>

      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-slate-500">
          Project {project.number}
        </span>
        <span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.13em] text-slate-500">
          {project.kind}
        </span>
      </div>

      <div className="relative mt-6 flex items-start gap-3.5">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${styles.icon}`}
        >
          {project.icon === "Gauge" ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M12 14l4-4" strokeLinecap="round" />
              <path d="M4.6 18a8.5 8.5 0 1 1 14.8 0" strokeLinecap="round" />
              <circle cx="12" cy="14" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          ) : project.icon === "History" ? (
            <Layers className="h-4 w-4" aria-hidden="true" />
          ) : project.icon === "BarChart3" ? (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <ellipse cx="12" cy="5" rx="7.5" ry="3" />
              <path d="M4.5 5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5" />
              <path d="M4.5 11v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
            </svg>
          )}
        </span>
        <h3 className="text-balance font-display text-[16.5px] font-medium leading-snug tracking-tight text-white sm:text-[17.5px]">
          {project.title}
        </h3>
      </div>

      <p className="relative mt-3 text-[10.5px] font-medium uppercase tracking-[0.09em] text-slate-500">
        {project.client}
      </p>

      <p className="relative mt-3 text-pretty text-[12.5px] leading-6 text-slate-400">
        {project.summary}
      </p>

      {project.metric ? (
        <div className="relative mt-4 inline-flex items-baseline gap-2 self-start rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2">
          <span
            className={`font-display text-xl font-semibold tracking-tight ${styles.metric}`}
          >
            {project.metric.value}
          </span>
          <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-slate-500">
            {project.metric.label}
          </span>
        </div>
      ) : null}

      <div className="relative mt-5 rounded-xl border border-white/[0.06] bg-black/20 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-slate-600">
            Architecture
          </span>
          <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-slate-600">
            {project.architecture.length} stages
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-1 gap-y-1.5">
          {project.architecture.map((node, index) => (
            <Fragment key={node.label}>
              <span className="text-[9.5px] text-slate-400">{node.short}</span>
              {index < project.architecture.length - 1 ? (
                <ArrowRight
                  className="h-2.5 w-2.5 shrink-0 text-slate-700"
                  aria-hidden="true"
                />
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[9.5px] text-slate-500"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 3 ? (
          <span className="rounded-md border border-white/[0.05] px-2 py-1 text-[9.5px] text-slate-600">
            +{project.tech.length - 3}
          </span>
        ) : null}
      </div>

      <div className="relative mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
        <span className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-300 transition-colors duration-300 group-hover:text-white">
          View case study
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] text-slate-600 sm:inline">
            Interactive
          </span>
        </span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/[0.07] ${styles.arrow}`}
        >
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-shell"
    >
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects"
            eyebrow="04 — Featured Projects"
            title={
              <>
                Case studies in{" "}
                <span className="animated-gradient-text">data that delivers.</span>
              </>
            }
            description="Selected work from my time at Capgemini — the business challenge, the solution architecture and the outcomes. Open any project to explore the full case study."
          />
          <Reveal delay={0.12} className="shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_8px_2px_rgba(34,211,238,0.35)]" />
              4 interactive case studies
            </span>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={(index % 2) * 0.08}
              y={22}
              className="h-full"
            >
              <ProjectCard project={project} onOpen={setSelectedProject} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="max-w-2xl font-mono text-[8px] uppercase leading-4 tracking-[0.12em] text-slate-600">
            All projects reflect work delivered at Capgemini. Client-sensitive
            details and figures beyond those stated have been intentionally
            omitted.
          </p>
        </Reveal>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
