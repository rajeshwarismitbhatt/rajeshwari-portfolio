const variants = {
  primary:
    "border border-white/10 bg-gradient-to-r from-aurora via-iris to-cobalt text-white shadow-[0_16px_44px_-18px_rgba(139,92,246,0.85)] hover:shadow-[0_20px_55px_-16px_rgba(34,211,238,0.42)]",
  secondary:
    "border border-white/12 bg-white/[0.045] text-slate-100 hover:border-aqua/35 hover:bg-white/[0.075]",
  quiet:
    "border border-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  icon: Icon,
  iconPosition = "right",
  download = false,
  external = false,
  className = "",
}) {
  const externalProps = external
    ? { target: "_blank", rel: "noreferrer noopener" }
    : {};

  return (
    <a
      href={href}
      download={download || undefined}
      {...externalProps}
      className={`btn-shine group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-[13.5px] font-semibold tracking-[-0.01em] transition-all duration-300 sm:px-6 ${variants[variant]} ${className}`}
    >
      {Icon && iconPosition === "left" ? (
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
      {Icon && iconPosition === "right" ? (
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </a>
  );
}
