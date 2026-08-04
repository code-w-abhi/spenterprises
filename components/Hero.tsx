const TITLE = "S.P. Enterprises";

function AnimatedTitle() {
  return (
    <h1
      aria-label={TITLE}
      className="relative max-w-full px-1 font-display text-[clamp(2rem,8vw,4.5rem)] font-normal leading-[1.05] tracking-tight text-brown"
    >
      {TITLE.split("").map((char, i) => (
        <span
          key={`${char}-${i}`}
          aria-hidden="true"
          className="animate-letter"
          style={{ animationDelay: `${0.35 + i * 0.045}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col items-center overflow-hidden px-4 pb-6 pt-28 sm:px-6 sm:pb-8 sm:pt-32"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="animate-fade-up mb-4 flex flex-col items-center gap-3 sm:mb-5 sm:gap-3.5">
          <p className="animate-text-rise max-w-[17rem] font-sans text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-brown-muted sm:max-w-none sm:text-xs sm:tracking-[0.32em]">
            Providing Branding Solutions Since 2002
          </p>
          <div className="flex w-28 items-center gap-3 sm:w-56">
            <span className="animate-line-expand delay-1 h-px flex-1 bg-hairline" />
            <span className="animate-soft-pulse h-1.5 w-1.5 rotate-45 border border-brown/50 bg-transparent" />
            <span className="animate-line-expand delay-1 h-px flex-1 bg-hairline" />
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden py-1 sm:overflow-visible">
          <AnimatedTitle />
        </div>

        <p className="animate-text-rise delay-3 mt-3 max-w-sm px-2 font-serif text-base italic leading-relaxed text-brown/80 sm:mt-4 sm:max-w-2xl sm:text-lg md:text-xl">
          Effective Packaging Signifies Quality Products
        </p>
      </div>
    </section>
  );
}
