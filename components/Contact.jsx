import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import CopyEmailButton from "@/components/CopyEmailButton";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-shell relative overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-aurora/10 blur-[120px]" />
        <div className="absolute right-[8%] top-[18%] h-64 w-64 rounded-full bg-aqua/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="container-wide relative">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              id="contact"
              eyebrow="06 — Contact"
              title={
                <>
                  Have a data challenge{" "}
                  <span className="animated-gradient-text">worth solving?</span>
                </>
              }
              description="Whether it's an SAP Datasphere role, a data modeling conversation or a question about my work, I'd love to hear from you."
            />

            <Reveal delay={0.1} className="mt-8">
              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <div className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-white/[0.025]">
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex min-w-0 items-center gap-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-aqua/20 bg-aqua/10">
                      <Mail className="h-4 w-4 text-aqua" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-[12.5px] text-slate-300 transition-colors group-hover:text-white">
                        {site.email}
                      </span>
                    </span>
                  </a>
                  <CopyEmailButton />
                </div>

                <a
                  href={`tel:${site.phoneHref}`}
                  className="group flex items-center justify-between gap-3 border-t border-white/[0.06] p-4 transition-colors hover:bg-white/[0.025]"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Phone className="h-4 w-4 text-violet-200" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-slate-300 transition-colors group-hover:text-white">
                        {site.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-3 border-t border-white/[0.06] p-4 transition-colors hover:bg-white/[0.025]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <LinkedInIcon
                        className="h-4 w-4 text-blue-300"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] text-slate-300 transition-colors group-hover:text-white">
                        linkedin.com/in/rajeshwari-dhavale
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-3 border-t border-white/[0.06] p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <MapPin
                      className="h-4 w-4 text-indigo-200"
                      aria-hidden="true"
                    />
                  </span>
                  <span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                      Based in
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-slate-300">
                      Mumbai, India
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-4">
              <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-gradient-to-r from-aurora/[0.07] to-transparent p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-violet-200"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12.5px] font-medium text-slate-200">
                      Prefer the one-page version?
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Download my resume as a PDF.
                    </p>
                  </div>
                </div>
                <a
                  href={site.resume}
                  download
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-[11.5px] font-semibold text-slate-200 transition-colors hover:border-aqua/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} y={20} className="min-w-0">
            <div className="gradient-border glass-panel relative overflow-hidden rounded-[1.75rem] p-5 shadow-[0_30px_100px_-45px_rgba(0,0,0,0.95)] sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-iris/15 blur-3xl"
              />
              <div className="relative mb-6">
                <p className="eyebrow">Send a message</p>
                <h3 className="mt-3 font-display text-lg font-medium tracking-tight text-white">
                  Tell me what you're working on
                </h3>
                <p className="mt-1.5 text-[12px] leading-5 text-slate-500">
                  All fields are required. Replies come by email.
                </p>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
