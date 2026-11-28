import type { IconType } from "react-icons";
import {
  SiElectron,
  SiExpo,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

/*
 * Tech stack data shared by the services browser frame and the stack band.
 * Colors are brand colors tuned to read on white.
 */
export const technologies = {
  "next.js": { label: "Next.js", description: "sitios web rápidos y fáciles de encontrar", icon: SiNextdotjs, color: "#0f172a" },
  react: { label: "React", description: "pantallas cómodas de usar", icon: SiReact, color: "#149ECA" },
  "react-native": { label: "React Native", description: "apps para iPhone y Android", icon: SiExpo, color: "#0f172a" },
  electron: { label: "Electron", description: "programas instalables para Windows y Mac", icon: SiElectron, color: "#47848F" },
  tailwind: { label: "Tailwind", description: "diseño limpio y consistente", icon: SiTailwindcss, color: "#0EA5C6" },
  javascript: { label: "JavaScript", description: "interactividad en cada pantalla", icon: SiJavascript, color: "#C9A800" },
  typescript: { label: "TypeScript", description: "software confiable y fácil de crecer", icon: SiTypescript, color: "#3178C6" },
  "node.js": { label: "Node.js", description: "conecta tus herramientas y servicios", icon: SiNodedotjs, color: "#4E8F3A" },
  postgresql: { label: "PostgreSQL", description: "tu información segura y ordenada", icon: SiPostgresql, color: "#336791" },
  mysql: { label: "MySQL", description: "bases de datos confiables y probadas", icon: SiMysql, color: "#4479A1" },
  sqlite: { label: "SQLite", description: "datos locales, funciona sin internet", icon: SiSqlite, color: "#0F80CC" },
  python: { label: "Python", description: "automatizaciones y reportes", icon: SiPython, color: "#3776AB" },
} satisfies Record<string, { label: string; description: string; icon: IconType; color: string }>;

export type TechName = keyof typeof technologies;

/** Stack behind each service. */
export const serviceStacks = {
  web: { label: "Página web", stack: ["next.js", "react", "tailwind", "javascript"] },
  pos: { label: "Punto de venta", stack: ["react", "typescript", "electron", "node.js", "postgresql", "sqlite"] },
  automation: { label: "Automatización", stack: ["node.js", "python", "javascript"] },
  crm: { label: "CRM", stack: ["react", "next.js", "node.js", "postgresql", "mysql"] },
} satisfies Record<string, { label: string; stack: readonly TechName[] }>;

export const technologyTileSurface = "bg-[#edf5ff]/65 text-[#162c4d] ring-1 ring-inset ring-white/80 dark:bg-[#2b4a74]/70 dark:text-white dark:ring-sky-200/30";
