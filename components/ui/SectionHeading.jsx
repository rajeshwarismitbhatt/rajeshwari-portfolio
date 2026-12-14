import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <Reveal
      className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-gradient-to-r from-aurora to-aqua" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2
        id={`${id}-title`}
        className="mt-5 text-balance font-display text-[clamp(1.9rem,4.2vw,3.15rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-7 text-slate-400 md:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
