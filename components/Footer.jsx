import { ArrowUpRight, Heart, Mail, MapPin, Phone } from "lucide-react";
import LinkedInIcon from "@/components/ui/LinkedInIcon";
import { navItems, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07]">
      <div className="container-wide pb-10 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-aurora/25 via-iris/15 to-aqua/20">
                <span className="font-display text-[13px] font-semibold text-white">
                  {site.monogram}
                </span>
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium text-white">{site.name}</span>
                <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                  SAP Datasphere Analyst
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Designing governed cloud data models and analytics-ready
              experiences with SAP Datasphere.
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              {site.location}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Navigate
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13px] text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Connect
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2.5 text-[13px] text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 transition-colors hover:text-white"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-aqua" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 text-slate-600" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Built with Next.js
            <Heart className="h-3 w-3 text-aurora" aria-hidden="true" />
            and a focus on clean data.
          </p>
        </div>
      </div>
    </footer>
  );
}
