"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const code = [
  "<main>",
  "  <h1>Diseñamos espacios</h1>",
  '  <a href="#proyectos">Ver proyectos</a>',
  "</main>",
];

const deployLog = [
  "==> Compilando secciones…",
  "✓ Listo en 2.74s",
  "==> Subiendo archivos…",
  "==> Tu sitio está en línea",
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function ServiceConsolePreview() {
  const reducedMotion = useReducedMotion() === true;
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState<"editor" | "deploy" | "web">("editor");

  useEffect(() => {
    if (!seen || reducedMotion) return;
    const deploy = window.setTimeout(() => setPhase("deploy"), 2320);
    const web = window.setTimeout(() => setPhase("web"), 4280);
    return () => {
      window.clearTimeout(deploy);
      window.clearTimeout(web);
    };
  }, [seen, reducedMotion]);

  const showing = reducedMotion ? "web" : phase;

  return (
    <div ref={stage} className="mx-auto w-full max-w-[32rem]">
      <AnimatePresence mode="wait">
        <motion.div
          key={showing}
          initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.99, transition: { duration: reducedMotion ? 0 : 0.26, ease: "easeIn" } }}
          transition={{ duration: reducedMotion ? 0 : 0.44, ease }}
          className="flex min-h-[9.5rem] w-full flex-col"
        >
          {showing === "editor" && (
            <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <div className="flex items-end gap-2 border-b border-border bg-foreground/[0.03] px-2 pt-1.5 dark:bg-white/[0.03]">
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="-mb-px flex min-w-0 items-center gap-1.5 rounded-t-sm border border-b-0 border-border bg-card px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-foreground dark:bg-white/[0.07]"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" /> index.html
                </motion.span>
                <span className="ml-auto pb-1 font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase">Editor</span>
              </div>
              <pre className="overflow-hidden px-2.5 pt-2.5 pb-3 font-mono text-[clamp(9px,1.7vw,11.5px)] leading-5"><code>
                {code.map((line, index) => (
                  <motion.span
                    key={line}
                    className="flex w-fit gap-2.5 text-foreground"
                    initial={reducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: 0.42, delay: 0.2 + index * 0.36, ease: "linear" }}
                  >
                    <span aria-hidden="true" className="w-3 shrink-0 text-right text-muted-foreground/50 tabular-nums">{index + 1}</span>
                    {line}
                  </motion.span>
                ))}
              </code></pre>
            </div>
          )}

          {showing === "deploy" && (
            <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <div className="flex items-center gap-2 border-b border-border bg-foreground/[0.03] px-2.5 py-1.5 font-mono text-[9.5px] text-muted-foreground dark:bg-white/[0.03]">
                <span aria-hidden="true" className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="size-1.5 rounded-full bg-border" />
                </span>
                <span className="ml-1 font-semibold text-foreground">Terminal</span>
                <span className="ml-auto tracking-[0.14em] uppercase">Compilando</span>
              </div>
              <div className="grid content-start gap-1 bg-foreground/[0.025] px-3 pt-2.5 pb-3 font-mono text-[clamp(9px,1.7vw,11px)] leading-5 dark:bg-black/25">
                {deployLog.map((message, index) => (
                  <motion.p
                    key={message}
                    initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.16 + index * 0.3, ease }}
                    className={`w-fit ${index === deployLog.length - 1 ? "font-semibold text-success" : "text-foreground"}`}
                  >
                    {message}
                  </motion.p>
                ))}
              </div>
            </div>
          )}

          {showing === "web" && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease }}
              className="w-full"
            >
              <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
                <div className="flex items-center gap-2 border-b border-border bg-foreground/[0.03] px-2.5 pt-1.5 dark:bg-white/[0.03]">
                  <div className="-mb-px flex min-w-0 max-w-40 flex-1 items-center justify-between gap-2 rounded-t-sm border border-b-0 border-border bg-background px-2 py-1 font-mono text-[9.5px] font-semibold dark:bg-white/[0.07]">
                    <span className="flex min-w-0 items-center gap-1 truncate">
                      <Lock aria-hidden="true" className="size-2 shrink-0 text-brand-strong" /> tunegocio.com
                    </span>
                    <X aria-hidden="true" className="size-2.5 shrink-0 text-muted-foreground" />
                  </div>
                  <div aria-hidden="true" className="ml-auto flex shrink-0 items-center gap-1 self-center pb-1">
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                    <span className="size-1.5 rounded-full bg-border" />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-foreground/[0.03] px-2.5 py-1.5 font-mono text-[9.5px] text-muted-foreground dark:bg-white/[0.03]">
                  <span className="min-w-0 flex-1 truncate rounded-sm bg-background px-2 py-0.5 ring-1 ring-border ring-inset dark:bg-white/[0.06]">tunegocio.com</span>
                </div>
                <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 p-2.5 sm:p-3">
                  <div className="min-w-0 self-center">
                    <p className="text-[11px] leading-tight font-bold sm:text-xs">Diseñamos espacios para tu día a día</p>
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-sm bg-brand/12 px-1.5 py-1 text-[9.5px] font-semibold text-brand-strong dark:bg-brand/20">
                      Ver proyectos <ArrowUpRight aria-hidden="true" className="size-2.5" />
                    </span>
                  </div>
                  <div aria-hidden="true" className="relative min-h-16 overflow-hidden rounded-sm border border-brand/20 bg-[linear-gradient(140deg,var(--brand-soft),transparent_75%)] dark:border-brand/25">
                    <span className="absolute top-[18%] right-[16%] size-[36%] rounded-full border border-brand/25 bg-brand/30" />
                    <span className="absolute -bottom-[38%] left-[6%] aspect-square w-[80%] rotate-45 rounded-sm bg-brand/25" />
                    <span className="absolute -right-[10%] -bottom-[42%] aspect-square w-[62%] rotate-45 rounded-sm bg-brand/15" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
