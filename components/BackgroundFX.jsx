export default function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-ink" />
      <div className="bg-grid mask-fade absolute inset-0 opacity-70" />

      <div className="orb animate-pulse-soft absolute -left-32 -top-40 h-[34rem] w-[34rem] bg-aurora/25" />
      <div
        className="orb animate-pulse-soft absolute -right-40 top-24 h-[30rem] w-[30rem] bg-aqua/14"
        style={{ animationDelay: "-2.5s" }}
      />
      <div
        className="orb animate-pulse-soft absolute bottom-[-12rem] left-1/3 h-[32rem] w-[32rem] bg-iris/16"
        style={{ animationDelay: "-4s" }}
      />

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink via-ink/70 to-transparent" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
