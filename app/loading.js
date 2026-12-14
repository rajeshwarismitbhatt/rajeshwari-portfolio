export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="flex flex-col items-center gap-4">
        <span className="relative grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-aurora/25 to-aqua/15">
          <span className="font-display text-sm font-semibold text-white">RD</span>
          <span className="absolute inset-0 animate-ping rounded-xl border border-aqua/20" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
          Loading portfolio
        </span>
      </div>
    </div>
  );
}
