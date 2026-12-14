import {
  BadgeCheck,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { principles, site } from "@/lib/content";

const principleIcons = { Layers, CheckCircle2, FileText };

const glance = [
  {
    icon: Briefcase,
    label: "Current role",
    value: "SAP Datasphere Analyst · Capgemini",
  },
  {
    icon: CalendarClock,
    label: "Experience",
    value: "Nearly two years, since December 2024",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "BE Computer Engineering, 2021 — 2024",
  },
  {
    icon: BadgeCheck,
    label: "Certifications",
    value: "Anthropic Claude AI Associate & Developer",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: site.location,
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-shell"
    >
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <div>
            <SectionHeading
              id="about"
              eyebrow="01 — About"
              title={
                <>
                  Data that is{" "}
                  <span className="animated-gradient-text">governed, validated</span>{" "}
                  and built to last.
                </>
              }
            />

            <Reveal delay={0.08} className="mt-6 max-w-2xl space-y-5">
              <p className="text-pretty text-[15px] leading-7 text-slate-400 md:text-base md:leading-8">
                I'm an SAP Datasphere Analyst at Capgemini, based in Mumbai. I
                design, build and enhance cloud-based data solutions across the
                software development lifecycle — from understanding a business
                requirement to designing the space, building the data layer,
                validating the output and documenting the solution for the
                teams who run it.
              </p>
              <p className="text-pretty text-[15px] leading-7 text-slate-400 md:text-base md:leading-8">
                My work sits at the intersection of data modeling, integration
                and delivery. In Agile/Scrum environments, I use SQL, replication
                flows, data flows and task chains to move and shape data
                reliably. I care about the details that make data usable:
                validation, reconciliation, UAT, clear technical documentation
                and close collaboration with functional consultants and
                stakeholders.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="mt-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
                What I work with
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {[
                  "Data modeling",
                  "Cloud integration",
                  "SQL",
                  "Troubleshooting",
                  "Validation",
                  "UAT",
                  "Technical documentation",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11.5px] text-slate-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.14} y={20} className="lg:pt-1">
            <div className="gradient-border glass-panel relative overflow-hidden rounded-[1.75rem] p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-16 h-44 w-44 rounded-full bg-aurora/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-aqua/10 blur-3xl"
              />

              <div className="relative flex items-center justify-between">
                <span className="eyebrow">At a glance</span>
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05]">
                  <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                </span>
              </div>

              <ul className="relative mt-7 space-y-5">
                {glance.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.04]">
                        <Icon
                          className="h-3.5 w-3.5 text-aqua"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-slate-600">
                          {item.label}
                        </p>
                        <p className="mt-1 text-[13px] leading-5 text-slate-200">
                          {item.value}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="relative mt-7 border-t border-white/[0.07] pt-5">
                <p className="text-pretty text-[12.5px] leading-6 text-slate-400">
                  The through-line: make enterprise data{" "}
                  <span className="text-slate-200">easier to trust</span> and
                  easier to build on.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20">
          {principles.map((principle, index) => {
            const Icon = principleIcons[principle.icon];
            return (
              <Reveal
                key={principle.title}
                delay={index * 0.08}
                y={18}
                className="h-full"
              >
                <div className="group card-lift glass-panel h-full rounded-2xl p-5 hover:border-white/15">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-aurora/15 to-aqua/10">
                    <Icon
                      className="h-4 w-4 text-violet-200"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-4 font-display text-[15px] font-medium tracking-tight text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-6 text-slate-400">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
