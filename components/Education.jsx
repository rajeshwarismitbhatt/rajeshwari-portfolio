import { Award, BadgeCheck, GraduationCap, MapPin, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { certifications, education } from "@/lib/content";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-shell"
    >
      <div className="container-wide">
        <SectionHeading
          id="education"
          eyebrow="05 — Education & Certifications"
          title={
            <>
              A foundation in engineering.{" "}
              <span className="animated-gradient-text">A habit of learning.</span>
            </>
          }
          description="Formal computer engineering training, complemented by Anthropic Claude AI certifications and continuous hands-on learning in the SAP data ecosystem."
        />

        <div className="mt-11 grid gap-5 lg:grid-cols-[1.16fr_0.84fr] lg:gap-6">
          <Reveal y={20}>
            <article className="gradient-border glass-panel relative h-full overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="bg-dots absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-aurora/12 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[8rem] font-semibold leading-none text-white/[0.025] sm:text-[10rem]"
              >
                BE
              </span>

              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-aurora/20 to-aqua/10">
                    <GraduationCap
                      className="h-5 w-5 text-violet-200"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-500">
                      Bachelor of Engineering
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-medium tracking-tight text-white sm:text-xl">
                      {education.degree}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-400">
                  {education.period}
                </span>
              </div>

              <div className="relative mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[14px] font-medium text-slate-200">
                    {education.institution}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-slate-500">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {education.location}
                  </p>
                  <p className="mt-4 max-w-sm text-[12.5px] leading-6 text-slate-400">
                    A computer engineering foundation across software
                    development, data systems and problem solving — the base I
                    now apply to enterprise data modeling and delivery.
                  </p>
                </div>

                <div className="relative shrink-0 self-start sm:self-center">
                  <div className="relative h-[6.5rem] w-[6.5rem]">
                    <svg
                      viewBox="0 0 120 120"
                      className="h-full w-full -rotate-90"
                      role="img"
                      aria-label={`CGPA ${education.cgpa}`}
                    >
                      <defs>
                        <linearGradient
                          id="cgpa-gradient"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#8b5cf6" />
                          <stop offset="60%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="rgba(148,163,184,0.12)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="url(#cgpa-gradient)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray="314"
                        strokeDashoffset="66"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-xl font-semibold tracking-tight text-white">
                        7.9
                      </span>
                      <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-slate-500">
                        / 10 CGPA
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 border-t border-white/[0.07] pt-4">
                <p className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                  <Sparkles className="h-2.5 w-2.5 text-aqua" aria-hidden="true" />
                  2021 — 2024 · Sinhgad Institute of Technology, Lonavala
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} y={20} className="h-full">
            <aside className="gradient-border glass-panel relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-aqua/10 blur-3xl"
              />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-aqua/20 bg-aqua/10">
                    <Award className="h-4 w-4 text-aqua" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[15px] font-medium tracking-tight text-white">
                    Certifications
                  </h3>
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                  02 credentials
                </span>
              </div>

              <ul className="relative mt-5 space-y-3">
                {certifications.map((certification) => (
                  <li
                    key={certification.name}
                    className="group card-lift rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 hover:border-white/15"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <BadgeCheck
                          className="h-4 w-4 text-violet-200"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="text-[12.5px] font-medium leading-5 text-slate-200">
                          {certification.name}
                        </p>
                        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
                          {certification.issuer}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto pt-5">
                <p className="text-[11.5px] leading-5 text-slate-500">
                  Building on a computer engineering foundation with applied AI
                  literacy for modern data work.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
