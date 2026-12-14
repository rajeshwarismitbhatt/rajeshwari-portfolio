import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
          <Compass className="h-5 w-5 text-aqua" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-aqua/80">
          404 — Page not found
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
          This data path doesn't exist.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          The page you're looking for may have moved. Head back to the portfolio
          to explore my work.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-aqua/30 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}
