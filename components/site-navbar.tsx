"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const whatsappUrl =
  "https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20productos%20y%20servicios.";

const activeMetal =
  "bg-[linear-gradient(180deg,#1261db,#0b49ad)] shadow-[inset_0_1px_0_#a9ceff55] dark:bg-[linear-gradient(180deg,#233e5e,#1a2d48)] dark:shadow-[inset_0_1px_0_#9bbbde29]";

const links = [
  { label: "Inicio", href: "/#soluciones", id: "soluciones" },
  { label: "Servicios", href: "/#sistemas", id: "sistemas" },
  { label: "Proceso", href: "/#proceso", id: "proceso" },
  { label: "Productos", href: "/#productos", id: "productos" },
  { label: "Recargas", href: "/recargas", id: "recargas" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const homeNav = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroBottom, setHeroBottom] = useState(0);
  const [activeSection, setActiveSection] = useState("soluciones");
  const [hovered, setHovered] = useState<string | null>(null);
  const reducedMotion = useReducedMotion() === true;


  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 12);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!homeNav) return;
    const hero = document.getElementById("soluciones");
    if (!hero) return;
    const updateHeroBottom = () => setHeroBottom(hero.getBoundingClientRect().bottom);
    updateHeroBottom();
    window.addEventListener("scroll", updateHeroBottom, { passive: true });
    window.addEventListener("resize", updateHeroBottom);
    return () => {
      window.removeEventListener("scroll", updateHeroBottom);
      window.removeEventListener("resize", updateHeroBottom);
    };
  }, [homeNav]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const onProductPage = ["/vendia", "/barberia", "/restaurantes"].includes(pathname);
  const activeId = pathname === "/recargas" ? "recargas" : pathname === "/" ? activeSection : onProductPage ? "productos" : null;
  const darkTop = homeNav && heroBottom > 72;
  const barSurface = darkTop
    ? scrolled
      ? "bg-[#050b16]/85 shadow-[0_8px_24px_-15px_rgba(0,0,0,0.75)] backdrop-blur-md"
      : "bg-[#050b16]"
    : scrolled
      ? "bg-[#eaf3ff]/90 shadow-[0_8px_24px_-15px_rgba(24,55,97,0.36)] backdrop-blur-md dark:bg-[#0b1a30]/90 dark:shadow-[0_8px_24px_-15px_rgba(0,0,0,0.7)]"
      : homeNav
        ? "bg-[#e5f0ff] dark:bg-[#071225]"
        : "site-navbar-canvas";
  const activeTransition = {
    duration: reducedMotion ? 0 : 0.34,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`relative px-5 motion-safe:transition-[background-color,box-shadow] motion-safe:duration-250 sm:px-8 lg:px-10 ${barSurface}`}
      >
        <div
          className="relative mx-auto flex h-16 max-w-6xl lg:h-[4.5rem] items-center justify-between gap-4"
        >
          <Link
            href="/#soluciones"
            onClick={closeMenu}
            aria-label="JRP Core, inicio"
            className="group absolute left-1/2 flex min-w-0 shrink-0 -translate-x-1/2 lg:static lg:translate-x-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <span className="grid size-12 shrink-0 lg:size-10 place-items-center transition-transform duration-300 motion-safe:group-hover:scale-105">
              <Image
                src="/jrp-mark.png"
                alt=""
                width={42}
                height={42}
                priority
                className={`size-full object-contain ${darkTop ? "hidden" : "dark:hidden"}`}
              />
              <Image
                src="/jrp-core-02-icono-color-fondo-oscuro.svg"
                alt=""
                width={42}
                height={34}
                className={`h-auto w-[82%] object-contain ${darkTop ? "block" : "hidden dark:block"}`}
              />
            </span>
            <span className="hidden leading-tight lg:block">
              <span className={`block font-heading text-[20px] font-bold tracking-[-0.04em] sm:text-[22px] ${darkTop ? "text-white" : "text-foreground"}`}>
                JRP <span className={darkTop ? "text-sky-300" : "text-brand"}>Core</span>
              </span>
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
              {links.map((link) => {
                const active = activeId === link.id;
                const spring = reducedMotion
                  ? { duration: 0 }
                  : ({ type: "spring", stiffness: 420, damping: 34, mass: 0.8 } as const);
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      aria-current={active ? (link.id === "recargas" ? "page" : "location") : undefined}
                      onMouseEnter={() => setHovered(link.id)}
                      onFocus={() => setHovered(link.id)}
                      onBlur={() => setHovered(null)}
                      className={`relative isolate block rounded-full px-4 py-2 text-[14px] font-medium motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                        active
                          ? "text-white dark:text-sky-200"
                          : darkTop
                            ? "text-slate-400 hover:text-white"
                            : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={reducedMotion ? undefined : "nav-active"}
                          initial={false}
                          aria-hidden="true"
                          transition={activeTransition}
                          className={`absolute inset-0 -z-10 rounded-full ${activeMetal}`}
                        />
                      )}
                      {/* Hover: soft pill, only on links that are not active */}
                      {hovered === link.id && !active && (
                        <motion.span
                          layoutId="nav-hover"
                          aria-hidden="true"
                          transition={spring}
                          className="absolute inset-0 -z-10 rounded-full bg-current/10"
                        />
                      )}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-cta glass-cta-primary hidden min-h-11 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors lg:inline-flex"
            >
              Hablemos
              <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowUpRight className="size-4" /></span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className={`inline-flex size-11 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden ${darkTop ? "text-white" : "text-brand-strong"}`}
            >
              <span aria-hidden="true" className="grid size-9 -rotate-12 place-items-center rounded-[0.65rem] bg-linear-to-br from-[#e4f2ff] to-[#b8d9ff] shadow-[2px_3px_0_#93b7e8] dark:from-[#243f62] dark:to-[#152d4b] dark:shadow-[2px_3px_0_#081729] motion-safe:transition-transform motion-safe:duration-200 motion-safe:in-[button:hover]:rotate-0 motion-safe:in-[button:active]:translate-y-0.5">
                {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Cerrar menú"
          onClick={closeMenu}
          className={`absolute inset-0 bg-slate-950/35 backdrop-blur-[3px] transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,22rem)] flex-col border-l border-border bg-background/95 p-5 pt-7 shadow-[-24px_0_70px_-24px_oklch(0.19_0.06_258/0.4)] backdrop-blur-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
          {...(!menuOpen ? { "aria-hidden": true, inert: true } : {})}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-heading text-lg font-bold tracking-[-0.04em] text-foreground">JRP <span className="text-brand">Core</span></span>
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={closeMenu}
              className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft/70 text-brand-strong dark:bg-sky-300/10 transition-colors hover:bg-brand-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-[18px]" />
            </button>
          </div>
          <div className="space-y-1">
            {links.map((link) => {
              const active = activeId === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? (link.id === "recargas" ? "page" : "location") : undefined}
                  onClick={closeMenu}
                  className={`flex min-h-12 items-center justify-between rounded-xl px-3 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? `${activeMetal} text-white dark:text-sky-200` : "text-foreground hover:bg-brand-soft/45 hover:text-brand"}`}
                >
                  {link.label}
                  {active ? (
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                  ) : (
                    <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground" />
                  )}
                </Link>
              );
            })}
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className="glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors mt-5"
          >
            Hablemos de tu proyecto
            <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowUpRight className="size-4" /></span>
          </a>
          <p className="mt-auto pt-8 text-center font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-muted-foreground/70">Ingeniería de software</p>
        </nav>
      </div>
    </header>
  );
}
