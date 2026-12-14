import { ArrowDown, ArrowRight, Download, Mail, MapPin } from "lucide-react";
import DataArchitecture from "@/components/DataArchitecture";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import ButtonLink from "@/components/ui/ButtonLink";
import { site } from "@/lib/content";

const focusAreas = ["SAP Datasphere", "Data Modeling", "SQL", "Cloud Integration"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_70%_60%_at_65%_18%,rgba(99,102,241,0.13),transparent_65%)]" />
        <div className="absolute right-[6%] top-[24%] h-72 w-72 rounded-full bg-aqua/10 blur-[100px]" />
        <div className="absolute left-[-8%] bottom-[8%] h-72 w-72 rounded-full bg-aurora/10 blur-[110px]" />
      </div>

      <div className="container-wide relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-6 xl:gap-12">
          <Reveal className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <MapPin className="h-3 w-3 text-slate-500" aria-hidden="true" />
                <span className="text-[11px] font-medium text-slate-300">
                  Mumbai, India
                </span>
                <span className="h-3 w-px bg-white/10" aria-hidden="true" />
                <span className="text-[11px] text-slate-400">
                  Currently at Capgemini
                </span>
              </span>
            </div>

            <p className="eyebrow mt-7">SAP Datasphere Analyst — Data Engineering</p>

            <h1 className="mt-4 text-balance font-display text-[clamp(2.2rem,5.6vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
              Building{" "}
              <span className="animated-gradient-text">Intelligent Data</span>{" "}
              Experiences with SAP Datasphere.
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-[15px] leading-7 text-slate-400 sm:text-base sm:leading-8">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={7}>
                <ButtonLink href="#projects" icon={ArrowRight}>
                  Explore My Work
                </ButtonLink>
              </Magnetic>
              <Magnetic strength={7}>
                <ButtonLink
                  href={site.resume}
                  icon={Download}
                  iconPosition="left"
                  download
                  variant="secondary"
                >
                  Download Resume
                </ButtonLink>
              </Magnetic>
              <Magnetic strength={7}>
                <ButtonLink
                  href="#contact"
                  icon={Mail}
                  iconPosition="left"
                  variant="quiet"
                >
                  Let's Connect
                </ButtonLink>
              </Magnetic>
            </div>

            <div className="mt-9 flex max-w-xl flex-wrap items-center gap-x-3 gap-y-2.5 border-t border-white/[0.07] pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
                Focus
              </span>
              {focusAreas.map((area, index) => (
                <span key={area} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span
                      className="h-1 w-1 rounded-full bg-slate-700"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="text-[11.5px] text-slate-400">{area}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18} y={18} className="relative lg:pl-4">
            <DataArchitecture />
          </Reveal>
        </div>

        <Reveal delay={0.35} className="mt-12 lg:mt-16">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 rounded-full text-[11px] font-medium tracking-wide text-slate-500 transition-colors hover:text-slate-300"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-colors group-hover:border-aqua/35">
              <ArrowDown
                className="h-3.5 w-3.5 text-aqua transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            Scroll to explore
          </a>
        </Reveal>
      </div>
    </section>
  );
}
