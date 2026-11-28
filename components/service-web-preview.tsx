"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Lock, Minus, Plus, RotateCw, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const code = [
  "<main>",
  "  <h1>Diseñamos espacios</h1>",
  '  <a href="#proyectos">Ver proyectos</a>',
  "</main>",
];

const deploymentLog = ["Preparando la página", "Compilación completa", "Publicando los archivos", "Sitio en línea"] as const;

export function ServiceWebPreview() {
  const reducedMotion = useReducedMotion() === true;
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.4 });
  const [phase, setPhase] = useState<"editor" | "deploy" | "web">("editor");

  useEffect(() => {
    if (!seen || reducedMotion) return;
    const deploy = window.setTimeout(() => setPhase("deploy"), 1660);
    const live = window.setTimeout(() => setPhase("web"), 3640);
    return () => {
      window.clearTimeout(deploy);
      window.clearTimeout(live);
    };
  }, [seen, reducedMotion]);

  const showing = reducedMotion ? "web" : phase;

  return (
    <div ref={stage} className="relative mx-auto grid min-h-[13rem] w-full max-w-[32rem] items-center sm:min-h-[14rem]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={showing}
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20, transition: { duration: reducedMotion ? 0 : 0.32, ease: "easeIn" } }}
          transition={{ duration: reducedMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full overflow-hidden rounded-sm bg-[#fbfdff] text-[#122541] dark:bg-[#0e1a2d] dark:text-slate-100 [grid-area:1/1] ${showing === "web" ? "pb-5 [mask-image:linear-gradient(to_bottom,black_calc(100%_-_32px),transparent)]" : ""}`}
        >
          {showing === "editor" && (
            <>
              <div className="border-b border-[#bfd4eb] dark:border-[#355174] bg-[#e2eefc] dark:bg-[#12223b] px-3 py-2 font-mono text-xs text-blue-900 dark:text-sky-100">index.html</div>
              <pre className="overflow-hidden p-3 font-mono text-[clamp(8px,1.7vw,12px)] leading-5"><code>
                {code.map((line, index) => (
                  <motion.span
                    key={line}
                    className="block w-fit text-blue-900 dark:text-sky-100"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={seen ? { clipPath: "inset(0 0% 0 0)" } : undefined}
                    transition={{ duration: 0.3, delay: index * 0.26, ease: "linear" }}
                  >
                    {line}
                  </motion.span>
                ))}
              </code></pre>
            </>
          )}
          {showing === "deploy" && (
            <>
              <div className="flex items-center justify-between gap-2 border-b border-[#bfd4eb] dark:border-[#355174] bg-[#e2eefc] dark:bg-[#12223b] px-3 py-2 font-mono text-xs text-slate-700 dark:text-slate-200">
                <span>Despliegue / producción</span>
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: 0.93 }} className="inline-flex items-center gap-1 text-emerald-800 dark:text-emerald-300">
                  <Check aria-hidden="true" className="size-3" /> Publicado
                </motion.span>
              </div>
              <div className="grid gap-1.5 px-3 py-3.5 font-mono text-[11px] leading-5 sm:px-4">
                {deploymentLog.map((message, index) => (
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: 0.13 + index * 0.25 }}
                    className={`flex gap-2 ${index === deploymentLog.length - 1 ? "text-emerald-800 dark:text-emerald-300" : "text-slate-700 dark:text-slate-200"}`}
                  >
                    <span aria-hidden="true" className="text-blue-700 dark:text-sky-300">›</span>{message}
                  </motion.p>
                ))}
              </div>
            </>
          )}
          {showing === "web" && (
            <>
              <div className="border-b border-[#bfd4eb] dark:border-[#355174] bg-[#e2eefc] dark:bg-[#12223b] text-slate-600 dark:text-slate-300">
                <div className="flex min-w-0 items-end gap-2 px-2.5 pt-0.5">
                  <div className="-mb-px flex min-w-0 max-w-40 flex-1 items-center justify-between gap-2 rounded-t border border-b-0 border-[#bfd4eb] dark:border-[#355174] bg-[#f4f9ff] dark:bg-[#1b3050] px-2 py-1.5 text-[10px] font-medium text-[#122541] dark:text-white">
                    <span className="truncate">Estudio Norte</span>
                    <X aria-hidden="true" className="size-3 shrink-0 text-slate-600 dark:text-slate-300" />
                  </div>
                  <Plus aria-hidden="true" className="size-3.5 shrink-0 self-center" />
                  <div aria-hidden="true" className="ml-auto flex shrink-0 items-center gap-2.5 self-center">
                    <Minus className="size-3" /><Square className="size-2.5" /><X className="size-3" />
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#f4f9ff] dark:bg-[#1b3050] px-2.5 py-1.5">
                  <ArrowLeft aria-hidden="true" className="size-3 shrink-0" />
                  <RotateCw aria-hidden="true" className="size-3 shrink-0" />
                  <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-sm bg-[#dfecfa] dark:bg-[#0e1a2d] px-2 py-1 font-mono text-[10px]">
                    <Lock aria-hidden="true" className="size-2.5 shrink-0 text-blue-800 dark:text-sky-200" />
                    <span className="truncate">tunegocio.com</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[#d6e4f2] dark:border-white/10 px-3 py-2 text-[11px] sm:px-4"><span className="font-bold text-blue-800 dark:text-sky-200">Estudio Norte</span><span className="text-slate-600 dark:text-slate-300">Inicio · Proyectos · Contacto</span></div>
              <div className="grid min-h-36 grid-cols-[1.1fr_0.9fr] gap-3 p-3 sm:min-h-40 sm:p-4">
                <div className="self-center">
                  <p className="text-sm leading-tight font-bold sm:text-base">Diseñamos espacios para tu día a día</p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-sm bg-[#d6e8fb] dark:bg-[#244979] px-2 py-1 text-[10px] font-semibold">Ver proyectos <ArrowUpRight aria-hidden="true" className="size-3" /></span>
                </div>
                <div className="relative min-h-20 overflow-hidden rounded-sm border border-blue-200 bg-[linear-gradient(140deg,#bad5ee,#d8e8f8)] dark:border-sky-200/20 dark:bg-[linear-gradient(140deg,#194067,#396597)]">
                  <span className="absolute top-[19%] right-[18%] size-[34%] rounded-full border border-sky-100/25 bg-[#88bce1]" />
                  <span className="absolute -bottom-[36%] left-[5%] aspect-square w-[81%] rotate-45 rounded-sm bg-[#608eb9]" />
                  <span className="absolute -right-[9%] -bottom-[40%] aspect-square w-[64%] rotate-45 rounded-sm bg-[#a1cbe7]" />
                </div>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

