"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Boxes, Database, Layers, Sparkles, Workflow } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { skillGroups } from "@/lib/content";

const icons = { Layers, Boxes, Database, Workflow };

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const reduceMotion = useReducedMotion();
  const activeGroup = skillGroups[activeIndex];
  const ActiveIcon = icons[activeGroup.icon];

  const handleKeyDown = (event) => {
    const last = skillGroups.length - 1;
    let nextIndex = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = activeIndex === last ? 0 : activeIndex + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = activeIndex === 0 ? last : activeIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = last;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-shell"
    >
      <div className="container-wide">
        <SectionHeading
          id="skills"
          eyebrow="02 — Technical Skills"
          title={
            <>
              A toolkit for{" "}
              <span className="animated-gradient-text">end-to-end data delivery.</span>
            </>
          }
          description="Four connected areas of capability — from building in SAP Datasphere to shaping, validating and delivering the data behind reporting."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <Reveal y={18} className="min-w-0">
            <div
              role="tablist"
              aria-label="Skill categories"
              onKeyDown={handleKeyDown}
              className="-mx-1 flex w-full max-w-full snap-x gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {skillGroups.map((group, index) => {
                const Icon = icons[group.icon];
                const selected = index === activeIndex;
                return (
                  <button
                    key={group.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`skill-panel-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex min-w-[230px] snap-start items-start gap-3 rounded-2xl border p-4 text-left outline-offset-2 transition-colors duration-300 lg:min-w-0 lg:w-full lg:p-4 ${
                      selected
                        ? "border-aurora/25 text-white"
                        : "border-white/[0.06] bg-white/[0.02] text-slate-300 hover:border-white/12 hover:bg-white/[0.04]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="skill-tab-active"
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-aurora/14 via-iris/8 to-transparent"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                      />
                    )}
                    <span
                      className={`relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors ${
                        selected
                          ? "border-aurora/30 bg-aurora/15 text-violet-200"
                          : "border-white/[0.08] bg-white/[0.04] text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="relative z-10 min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-display text-[14px] font-medium tracking-tight">
                          {group.label}
                        </span>
                        {group.note ? (
                          <span className="hidden rounded-full border border-aqua/20 bg-aqua/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-aqua/90 lg:inline">
                            {group.note}
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-1 block text-[11px] leading-4 text-slate-500">
                        {group.tagline}
                      </span>
                    </span>
                    <span className="relative z-10 mt-1 font-mono text-[9px] text-slate-600">
                      0{index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} y={18} className="min-w-0">
            <div className="gradient-border glass-panel relative min-h-[22rem] overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-iris/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-aurora/10 blur-3xl"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeGroup.id}
                  id={`skill-panel-${activeGroup.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${activeGroup.id}`}
                  tabIndex={0}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-full flex-col outline-none"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-aurora/25 bg-gradient-to-br from-aurora/20 to-aqua/10 shadow-[0_0_28px_-8px_rgba(139,92,246,0.5)]">
                        <ActiveIcon
                          className="h-5 w-5 text-violet-100"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-slate-500">
                          Capability area
                        </p>
                        <h3 className="mt-1 font-display text-lg font-medium tracking-tight text-white">
                          {activeGroup.label}
                        </h3>
                      </div>
                    </div>
                    <span className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 sm:flex">
                      <Sparkles className="h-2.5 w-2.5 text-aqua" aria-hidden="true" />
                      {activeGroup.skills.length} capabilities
                    </span>
                  </div>

                  <p className="mt-5 max-w-xl text-pretty text-[13.5px] leading-6 text-slate-400">
                    {activeGroup.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeGroup.skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={
                          reduceMotion ? false : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: reduceMotion ? 0 : index * 0.025,
                        }}
                        className="cursor-default rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-[12px] text-slate-300 transition-colors duration-200 hover:border-aqua/30 hover:bg-white/[0.06] hover:text-white"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-2 border-t border-white/[0.07] pt-5">
                    <span className="h-1 w-1 rounded-full bg-aqua/70" />
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                      Used across delivery · No proficiency scores implied
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
