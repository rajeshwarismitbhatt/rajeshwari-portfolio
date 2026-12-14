import {
  Building2,
  CalendarDays,
  Check,
  MapPin,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-shell"
    >
      <div className="container-wide">
        <SectionHeading
          id="experience"
          eyebrow="03 — Experience"
          title={
            <>
              Building in production,{" "}
              <span className="animated-gradient-text">not just in theory.</span>
            </>
          }
          description="Nearly two years designing and delivering SAP Datasphere solutions in a consulting environment — working closely with functional teams and the business."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.38fr_0.62fr] lg:gap-8">
          <Reveal y={20}>
            <div className="relative pl-7 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[11px] top-4 w-px bg-gradient-to-b from-aqua/70 via-aurora/35 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-4 grid h-[23px] w-[23px] place-items-center rounded-full border border-aqua/30 bg-ink"
              >
                <span className="h-2 w-2 rounded-full bg-aqua shadow-[0_0_12px_3px_rgba(34,211,238,0.4)]" />
              </span>

              <article className="card-lift gradient-border glass-panel relative overflow-hidden rounded-[1.75rem] p-6 hover:border-white/15 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-aurora/14 blur-3xl"
                />

                <div className="relative flex flex-wrap items-start justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-aurora/25 via-iris/15 to-aqua/15">
                      <span className="font-display text-lg font-semibold text-white">
                        C
                      </span>
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-medium tracking-tight text-white sm:text-lg">
                        {experience.role}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2
                            className="h-3 w-3 text-slate-500"
                            aria-hidden="true"
                          />
                          {experience.company}
                        </span>
                        <span className="text-slate-700" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-3 w-3 text-slate-500"
                            aria-hidden="true"
                          />
                          {experience.location}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-slate-300">
                    <CalendarDays
                      className="h-3 w-3 text-aqua"
                      aria-hidden="true"
                    />
                    {experience.period}
                  </span>
                </div>

                <p className="relative mt-5 border-t border-white/[0.07] pt-5 text-pretty text-[13.5px] leading-6 text-slate-400">
                  {experience.summary}
                </p>

                <ul className="relative mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {experience.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-aqua/20 bg-aqua/10">
                        <Check
                          className="h-2.5 w-2.5 text-aqua"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[12.5px] leading-6 text-slate-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-7 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-5">
                  <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                    <Sparkles
                      className="h-2.5 w-2.5 text-violet-300"
                      aria-hidden="true"
                    />
                    SDLC in Agile/Scrum
                  </span>
                  {["Requirements", "Design", "Build", "Validate", "UAT", "Document"].map(
                    (step) => (
                      <span
                        key={step}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-400"
                      >
                        {step}
                      </span>
                    )
                  )}
                </div>
              </article>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={20}>
            <aside className="gradient-border glass-panel relative h-full overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-aqua/10 blur-3xl"
              />
              <p className="eyebrow">Delivery rhythm</p>
              <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-white">
                From requirement to dependable handoff
              </h3>
              <p className="mt-2 text-[12.5px] leading-6 text-slate-400">
                A repeatable way of working that keeps business logic, data
                quality and documentation aligned.
              </p>

              <ol className="relative mt-6 space-y-4">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-[13px] top-2 w-px bg-gradient-to-b from-aurora/40 via-iris/25 to-transparent"
                />
                {experience.lifecycle.map((step, index) => (
                  <li key={step} className="relative flex items-center gap-3.5">
                    <span className="relative z-10 grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-white/10 bg-panel font-mono text-[8px] text-slate-400">
                      0{index + 1}
                    </span>
                    <span className="text-[12.5px] text-slate-300">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                  Working style
                </p>
                <p className="mt-1.5 text-[12px] leading-5 text-slate-400">
                  Curious, methodical and comfortable working across functional
                  and technical teams.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
