"use client";

import { useEffect } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="glass-panel w-full max-w-lg rounded-3xl p-8 text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
          This section could not be loaded.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Please try again. If the issue persists, you can reach me directly at{" "}
          <a
            href="mailto:rajeshwaridhawale3@gmail.com"
            className="text-aqua underline decoration-aqua/30 underline-offset-2 hover:text-white"
          >
            rajeshwaridhawale3@gmail.com
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aurora to-iris px-5 py-3 text-sm font-semibold text-white"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/20 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </a>
        </div>
      </div>
    </div>
  );
}
