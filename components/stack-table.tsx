"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { HeroPixelField } from "@/components/hero-pixel-field";
import { SectionTitleWords } from "@/components/section-title-words";
import { serviceStacks, technologies, technologyTileSurface, type TechName } from "@/components/tech-stack";

/*
 * Compact "tabla periódica" band: the stack as small 3D periodic-table tiles
 * scrolling right → left in an infinite marquee (paused on hover). Hovering a
 * tile lifts and tilts it while the rest dim; a one-line detail shows what it
 * is for and which services use it.
 */

const families = [
  { key: "interfaz", color: "#0EA5E9", items: ["next.js", "react", "react-native", "electron", "tailwind"] },
  { key: "codigo", color: "#6366F1", items: ["javascript", "typescript"] },
  { key: "datos", color: "#10B981", items: ["node.js", "postgresql", "mysql", "sqlite"] },
  { key: "auto", color: "#F59E0B", items: ["python"] },
] as const satisfies readonly { key: string; color: string; items: readonly TechName[] }[];

const symbols: Record<TechName, string> = {
  "next.js": "Nx",
  react: "Re",
  "react-native": "Rn",
  tailwind: "Tw",
  javascript: "Js",
  typescript: "Ts",
  "node.js": "No",
  postgresql: "Pg",
  python: "Py",
  electron: "El",
  mysql: "My",
  sqlite: "Sq",
};

const elements = families.flatMap((family) => family.items.map((name) => ({ name: name as TechName, family })));

const usedIn = (name: TechName) =>
  Object.values(serviceStacks)
    .filter((service) => (service.stack as readonly TechName[]).includes(name))
    .map((service) => service.label);

const ROTATE_MS = 3000;
const easeOut = [0.22, 1, 0.36, 1] as const;
const onDark = (color: string) => (color === "#0f172a" ? "#ffffff" : color);

const hoverLogoTone: Partial<Record<TechName, string>> = {
  typescript: "text-[#164e9a] dark:text-[#b7dbff]",
  postgresql: "text-[#204e73] dark:text-[#c4e3ff]",
  mysql: "text-[#205478] dark:text-[#c8e8ff]",
  sqlite: "text-[#075693] dark:text-[#ace1ff]",
  python: "text-[#1d5789] dark:text-[#c2e2ff]",
};


/* Slab thickness: stacked 1px shadows under the tile, like the hero layers. */
const restingDepth =
  "0 1px 0 var(--tile-edge), 0 3px 0 var(--tile-depth), 0 8px 15px -9px var(--tile-shadow)";
const liftedDepth = (color: string) =>
  `0 1px 0 ${color}, 0 2px 0 ${color}, 0 3px 0 ${color}cc, 0 4px 0 ${color}cc, 0 5px 0 ${color}99, 0 22px 30px -14px ${color}aa`;

function Tile({
  index,
  copy,
  lifted,
  dimmed,
  onHover,
  onLeave,
  onSelect,
}: {
  index: number;
  copy: boolean;
  lifted: boolean;
  dimmed: boolean;
  onHover: (index: number) => void;
  onLeave: () => void;
  onSelect: (index: number) => void;
}) {
  const { name } = elements[index];
  const hoverTone = lifted ? hoverLogoTone[name] : undefined;
  const tech = technologies[name];
  const Icon = tech.icon;

  return (
    <div className="[perspective:500px]">
      <button
        type="button"
        tabIndex={copy ? -1 : 0}
        aria-hidden={copy || undefined}
        aria-pressed={copy ? undefined : lifted}
        aria-label={copy ? undefined : `${tech.label}: ${tech.description}`}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(index)}
        onBlur={onLeave}
        onClick={() => onSelect(index)}
        style={{
          boxShadow: lifted ? liftedDepth(tech.color === "#0f172a" ? "#64748b" : tech.color) : restingDepth,
        }}
        className={`glass-sheen relative isolate flex size-20 items-center justify-center overflow-hidden rounded-2xl text-[#162c4d] backdrop-blur-sm before:-z-10 before:opacity-60 [--tile-edge:#b4cdee] [--tile-depth:#a0bbdf] [--tile-shadow:#26467580] dark:text-white dark:[--tile-edge:#3c5f8e] dark:[--tile-depth:#284873] dark:[--tile-shadow:#020817] transition-[transform,box-shadow,background-color,opacity,filter] duration-300 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-24 ${
          lifted
            ? "[transform:translateY(-12px)_rotateX(14deg)_scale(1.06)] motion-safe:[animation:stack-tile-rotate_2.4s_ease-in-out_infinite] bg-white/75 ring-1 ring-inset ring-blue-400/65 dark:bg-[#3a5d89]/80 dark:ring-sky-200/70"
            : technologyTileSurface
        } ${dimmed ? "opacity-55" : "opacity-100"}`}
      >
        {lifted && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{ background: `radial-gradient(circle at 50% 42%, ${onDark(tech.color)}${hoverTone ? "25" : "55"}, transparent 65%)` }}
          />
        )}
        <Icon
          aria-hidden="true"
          className={`size-9 sm:size-12 ${hoverTone ?? ""}`}
          style={hoverTone ? undefined : { color: tech.color === "#0f172a" ? "currentColor" : tech.color }}
        />
        <span className={`absolute bottom-1.5 right-2 font-heading text-[11px] font-bold leading-none ${lifted ? "text-[#15345f] dark:text-white" : "text-[#315178] dark:text-sky-100/85"}`}>
          {symbols[name]}
        </span>
      </button>
    </div>
  );
}

export function StackTable() {
  const reducedMotion = useReducedMotion() === true;
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.5 });
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);

  // Detail line rotates slowly until the visitor interacts.
  useEffect(() => {
    if (!inView || interacted || hovered !== null || reducedMotion) return;
    const id = window.setTimeout(() => setSelected((i) => (i + 1) % elements.length), ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [selected, inView, interacted, hovered, reducedMotion]);

  const hover = (index: number) => {
    setInteracted(true);
    setHovered(index);
    setSelected(index);
  };
  const leave = () => setHovered(null);
  const select = (index: number) => {
    setInteracted(true);
    setSelected(index);
  };

  const shownIndex = hovered ?? selected;
  const current = elements[shownIndex];
  const tech = technologies[current.name];
  const Icon = tech.icon;
  const services = usedIn(current.name);

  const row = (copy: boolean) =>
    families.map((family, familyIndex) => (
      <Fragment key={`${copy ? "b" : "a"}-${family.key}`}>
        {!reducedMotion && familyIndex > 0 && <span aria-hidden="true" className="h-10 w-px shrink-0 bg-sky-100/20" />}
        <div className={`flex gap-2.5 ${reducedMotion ? "flex-wrap" : "shrink-0"}`}>
          {family.items.map((name) => {
            const index = elements.findIndex((el) => el.name === name);
            const isLifted = index === hovered;
            return (
              <Tile
                key={name}
                index={index}
                copy={copy}
                lifted={isLifted}
                dimmed={hovered !== null && index !== hovered}
                onHover={hover}
                onLeave={leave}
                onSelect={select}
              />
            );
          })}
        </div>
        {/* gap before the next copy of the row */}
        {!reducedMotion && familyIndex === families.length - 1 && <span aria-hidden="true" className="h-10 w-px shrink-0 bg-sky-100/20" />}
      </Fragment>
    ));

  return (
    <div ref={rootRef} className="group/stack relative isolate flex w-full flex-col gap-4 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-center lg:gap-10 lg:py-16 lg:pr-0 lg:pl-[max(2.5rem,calc((100%_-_72rem)/2))]">
      {/* One-line detail of the selected element */}
      <div className="min-w-0 shrink-0 lg:w-[19rem]">
        <h2 className="mb-4 text-balance text-[clamp(2.25rem,4.2vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.045em] text-[#0b1730] dark:text-white lg:-ml-7">
          <SectionTitleWords text="Tecnologías que usamos" />
        </h2>
        <div aria-live="polite" className="hidden min-h-[3rem] lg:block">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={current.name}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: easeOut }}
              className="text-[15px] leading-6 text-slate-700 dark:text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0b1730] dark:text-white">
                <Icon aria-hidden="true" className="size-3.5" style={{ color: tech.color === "#0f172a" ? "currentColor" : tech.color }} />
                {tech.label}
              </span>
              {" · "}
              {tech.description}
              <span className="font-mono text-[12px]">
                {"  — en "}
                {(services.length ? services : ["apps a la medida"]).join(", ").toLowerCase()}
              </span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <ul className="grid grid-cols-3 gap-2 rounded-2xl bg-[radial-gradient(ellipse_at_top_right,#c7e0fd,transparent_75%)] p-2 sm:grid-cols-4 lg:hidden dark:bg-[radial-gradient(ellipse_at_top_right,#1d416b,transparent_75%)]">
        {elements.map(({ name }) => {
          const technology = technologies[name];
          const Logo = technology.icon;
          return (
            <li key={name} className="glass-sheen relative isolate flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl bg-white/55 px-1 py-3 text-center text-xs font-semibold text-foreground backdrop-blur-sm before:-z-10 before:opacity-60 dark:bg-sky-300/10">
              <Logo
                aria-hidden="true"
                className={`size-6 ${hoverLogoTone[name] ?? ""}`}
                style={hoverLogoTone[name] ? undefined : { color: technology.color === "#0f172a" ? "currentColor" : technology.color }}
              />
              {technology.label}
            </li>
          );
        })}
      </ul>

      {/* Infinite marquee (right → left), paused while hovering. Vertical padding leaves room for the lift. */}
      <div className="group/marquee relative isolate hidden min-h-64 lg:flex min-w-0 flex-1 items-center sm:min-h-72">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]">
          <div className="pointer-events-none absolute inset-0 z-10 opacity-55 dark:opacity-80"><HeroPixelField still /></div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,#dbeaff_16%,#aacdf4_52%,#7fb0e8_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,#0b1a30_16%,#0f2340_52%,#173356_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_83%_12%,#dbeaffb3,transparent_68%),radial-gradient(ellipse_at_94%_100%,#bdd9fa66,transparent_67%)] dark:bg-[radial-gradient(ellipse_at_83%_12%,#194b8c66,transparent_68%),radial-gradient(ellipse_at_94%_100%,#204a7b55,transparent_67%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_50%,#0754ce33,transparent_64%)] dark:bg-[radial-gradient(ellipse_at_78%_50%,#387ed155,transparent_64%)] opacity-0 group-hover/marquee:opacity-100 group-focus-within/marquee:opacity-100 motion-safe:transition-opacity motion-safe:duration-300" />
        </div>
        <div className={`w-full min-w-0 ${reducedMotion ? "" : "[mask-image:linear-gradient(to_right,transparent_0%,black_15%,black_100%)] [overflow-x:clip] focus-within:overflow-x-auto focus-within:[mask-image:none]"}`}>
          <div
            className={`flex py-5 ${
              reducedMotion
                ? ""
                : "w-max animate-[marquee_32s_linear_infinite] group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
            }`}
          >
            {/* Two identical copies; trailing padding = gap so -50% loops seamlessly */}
            <div className={`flex items-center gap-4 ${reducedMotion ? "flex-wrap" : "shrink-0 pr-4"}`}>{row(false)}</div>
            {!reducedMotion && <div className="flex shrink-0 items-center gap-4 pr-4">{row(true)}</div>}
          </div>
        </div>
        {/* Fundido izquierdo: el contenido se disuelve en el blanco de la página */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[16%] bg-gradient-to-r from-[var(--home-canvas-color,var(--background))] to-transparent" />
      </div>
    </div>
  );
}
