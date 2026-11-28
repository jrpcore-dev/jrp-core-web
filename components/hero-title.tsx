import { Fragment } from "react";

function HeroWords({ words, start }: { words: string[]; start: number }) {
  return words.map((word, index) => (
    <Fragment key={word}>
      {index > 0 && " "}
      <span
        className="hero-title-word hero-title-gradient inline-block"
        style={{ animationDelay: `${(start + index) * 65}ms` }}
      >
        {word}
      </span>
    </Fragment>
  ));
}

export function HeroTitle() {
  return (
    <h1 id="hero-title" className="title-on-dark w-full text-white">
      <span
        className="block text-[clamp(3.05rem,14.6vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.045em] lg:whitespace-nowrap lg:text-[length:var(--hero-lead-size)]"
      >
        <HeroWords words={["Software", "hecho"]} start={0} />{" "}
        <span
          className="hero-title-word relative inline-block whitespace-nowrap pr-[0.08em] font-accent text-[1.1em] font-normal italic leading-[0.9] tracking-[-0.02em]"
          style={{ animationDelay: "130ms" }}
        >
          <span className="hero-title-accent inline-block">
            a la medida
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 24"
            preserveAspectRatio="none"
            className="absolute -bottom-[0.12em] left-[2%] h-[0.22em] w-[96%] overflow-visible"
          >
            <path
              d="M4 16 C 60 6, 120 4, 180 9 S 270 18, 296 8"
              fill="none"
              stroke="url(#hero-underline)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="hero-underline" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#4388ed" stopOpacity="0.65" />
                <stop offset="1" stopColor="#00bfee" stopOpacity="0.75" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>{" "}
      <span
        className="mt-3 block text-[clamp(2.75rem,12.5vw,5.35rem)] font-semibold leading-[1.02] tracking-[-0.045em] lg:mt-4 lg:text-[length:var(--hero-tail-size)]"
      >
        <span className="block"><HeroWords words={["de", "tu", "negocio,"]} start={3} /></span>{" "}
        <span className="block"><HeroWords words={["para", "crecer."]} start={6} /></span>
      </span>
    </h1>
  );
}
