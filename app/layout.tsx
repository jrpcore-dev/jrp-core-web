import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Headings: characterful grotesque with optical sizing for large display text.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

// Accent: italic serif for highlighted words in headlines.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Technical labels (.WEB, .CORE, numbers, code-like UI).
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JRP Core | Software a la medida",
  description: "Estudio de software en México. Creamos páginas web, sistemas a la medida, automatizaciones y CRM para tu negocio.",
};

const themeScript = `(() => {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const sync = () => {
    let saved;
    try { saved = localStorage.getItem("jrp-theme"); } catch {}
    document.documentElement.classList.toggle("dark", saved === "dark" || (saved !== "light" && media.matches));
  };
  sync();
  media.addEventListener("change", sync);
  window.addEventListener("storage", (event) => { if (event.key === "jrp-theme") sync(); });
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        <Script id="jrp-theme" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
