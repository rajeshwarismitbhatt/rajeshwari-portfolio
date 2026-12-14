"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download, Mail, Menu, Phone, X } from "lucide-react";
import { navItems, site } from "@/lib/content";

const sectionIds = navItems.map((item) => item.href.slice(1));

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isSolid = scrolled || open;

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        isSolid
          ? "border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between md:h-20">
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl"
        >
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-aurora/25 via-iris/15 to-aqua/20 shadow-[0_0_24px_-6px_rgba(139,92,246,0.55)]">
            <span className="font-display text-[13px] font-semibold tracking-tight text-white">
              RD
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[13.5px] font-medium text-white">
              Rajeshwari Dhavale
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
              SAP Datasphere Analyst
            </span>
          </span>
          <span className="sr-only">— back to top</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-[13px] transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-aqua shadow-[0_0_10px_2px_rgba(34,211,238,0.45)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-slate-200 transition-colors duration-300 hover:border-aqua/35 hover:bg-white/[0.07] hover:text-white lg:inline-flex"
          >
            Let's connect
            <ArrowUpRight
              className="h-3.5 w-3.5 text-aqua transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/20 hover:text-white lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-aurora via-aqua to-iris"
        style={{ scaleX: progress }}
      />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/[0.06] bg-ink/95 backdrop-blur-2xl md:top-20 lg:hidden"
          >
            <div className="container-wide flex min-h-full flex-col pt-8 pb-10">
              <nav aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {navItems.map((item, index) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={
                          active === item.href.slice(1) ? "true" : undefined
                        }
                        className="group flex items-center justify-between border-b border-white/[0.06] py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[10px] text-slate-600">
                            0{index + 1}
                          </span>
                          <span className="font-display text-2xl font-medium tracking-tight text-slate-200 transition-colors group-hover:text-white">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-10">
                <a
                  href={site.resume}
                  download
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aurora to-iris px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_-16px_rgba(139,92,246,0.75)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>

                <div className="mt-6 space-y-3">
                  <a
                    href={`mailto:${site.email}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-aqua" aria-hidden="true" />
                    {site.email}
                  </a>
                  <a
                    href={`tel:${site.phoneHref}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-aqua" aria-hidden="true" />
                    {site.phone}
                  </a>
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                  Mumbai, India
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
