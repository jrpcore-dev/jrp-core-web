"use client";

import { useEffect, useRef } from "react";

const symbols = ["0", "1", "+", ":"];
const tones = ["#234262", "#325a82", "#4779a9", "#6399c5", "#8bc4e9", "#c3edff"];
const swell = (x: number, y: number) => Math.exp(-(x * x + y * y));

export function HeroPixelField({ still = false }: { still?: boolean }) {
  const field = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = field.current;
    const hero = canvas?.closest("section");
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let phone = false;
    const spacing = 8;
    let height = 0;
    let frame = 0;
    let lastPaint = -Infinity;
    let visible = false;

    const mark = new Image();
    const mask = document.createElement("canvas");
    const maskContext = mask.getContext("2d");
    let markPixels: Uint8ClampedArray | undefined;
    let markStride = 0;

    function sampleMark() {
      if (still || !maskContext || !mark.naturalWidth || !width || !height) return;
      const title = hero?.querySelector("#hero-title");
      const titleBounds = title?.getBoundingClientRect();
      const markCenterY = titleBounds && canvas
        ? titleBounds.top + titleBounds.height / 2 - canvas.getBoundingClientRect().top
        : height * 0.42;
      const markWidth = Math.min(width * (width < 768 ? 0.92 : 0.54), height * 0.94, 680);
      const markLift = Math.min(32, height * 0.04) + (phone ? 48 : 0);
      const markHeight = markWidth * (mark.naturalHeight / mark.naturalWidth);
      markStride = Math.ceil(width / spacing);
      mask.width = markStride;
      mask.height = Math.ceil(height / spacing);
      maskContext.translate(width / (2 * spacing), (markCenterY - markLift) / spacing);
      maskContext.rotate(-Math.PI / 12);
      maskContext.scale(1 / spacing, 1 / spacing);
      maskContext.drawImage(mark, -markWidth / 2, -markHeight / 2, markWidth, markHeight);
      markPixels = maskContext.getImageData(0, 0, mask.width, mask.height).data;
    }

    mark.onload = () => {
      sampleMark();
      paint(reduced.matches ? 0 : performance.now());
    };
    if (!still) mark.src = "/jrp-core-02-icono-color-fondo-oscuro.svg";

    function paint(now: number) {
      if (!context || !width || !height) return;
      const staticFrame = still || phone || reduced.matches;
      const logoPhase = still || reduced.matches ? 0 : now * (2 * Math.PI / 26000);
      const phase = staticFrame ? 0 : logoPhase;
      const drift = staticFrame ? 0 : now * (2 * Math.PI / 34000);
      const leftRise = staticFrame ? 0 : 0.24 * Math.sin(drift) + 0.12;
      const rightRise = staticFrame ? 0 : 0.21 * Math.sin(drift * 1.23 + 1.9) - 0.06;
      const paths = tones.map(() => new Path2D());
      context.clearRect(0, 0, width, height);
      context.font = "7px monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";

      const origin = spacing / 2;
      for (let y = origin; y < height; y += spacing) {
        const v = y / height;
        for (let x = origin; x < width; x += spacing) {
          const u = x / width;
          const curve = Math.sin(v * 6 + phase) * 0.075;
          const markCell = (Math.floor(y / spacing) * markStride + Math.floor(x / spacing)) * 4 + 3;
          const markLevel = (markPixels?.[markCell] ?? 0) / 255;
          const lateral = 1 - markLevel;
          const left = swell((u - 0.13 - curve) * 7.3, (v - 0.55 + leftRise * lateral) * 3.3);
          const right = swell((u - 0.87 - curve) * 7.3, (v - 0.29 + rightRise * lateral) * 3.5);
          const bottom = swell((u - 0.67) * 4.8, (v - 1.03) * 5);
          const band = Math.max(0, Math.cos(v * 17 - phase * 3 + Math.sin(u * 11) * 1.3)) ** 6;
          const ambient = Math.max(left, right, bottom) * (0.40 + band * 0.58) * (phone ? 0.72 : 1);
          let px = x;
          let py = y;

          const logoBand = phone && markLevel > 0
            ? Math.max(0, Math.cos(v * 17 - logoPhase * 3 + Math.sin(u * 11) * 1.3)) ** 6
            : band;
          const logo = markLevel * (phone ? 0.40 + logoBand * 0.40 : 0.40 + logoBand * 0.58);
          if (!still && !reduced.matches && markLevel > 0) {
            const lift = markLevel * logoBand;
            px += lift * 2;
            py -= lift * 5;
          }
          const level = Math.min(1, ambient + logo);
          if (level < 0.12) continue;
          const radius = 0.4 + level ** 1.4 * 2.8;
          const tone = Math.min(tones.length - 1, Math.floor(level * tones.length));
          const cell = ((x - origin) / spacing) * 13 + ((y - origin) / spacing) * 19;
          if (!phone && cell % 11 === 0 && level > 0.41) {
            context.fillStyle = tones[tone];
            context.fillText(symbols[(cell + Math.floor(phase * 5)) % symbols.length], px, py);
          } else {
            paths[tone].moveTo(px + radius, py);
            paths[tone].arc(px, py, radius, 0, Math.PI * 2);
          }
        }
      }

      paths.forEach((path, index) => {
        context.fillStyle = tones[index];
        context.fill(path);
      });
    }

    function tick(now: number) {
      frame = 0;
      if (still || !visible || reduced.matches || document.hidden) return;
      if (now - lastPaint >= (phone ? 50 : 32)) {
        paint(now);
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (still || reduced.matches) {
        paint(0);
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      width = Math.round(entry.contentRect.width);
      height = Math.round(entry.contentRect.height);
      const previousPhone = phone;
      phone = !still && width < 640;
      const scale = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      sampleMark();
      paint(reduced.matches ? 0 : performance.now());
      if (phone !== previousPhone) sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resize.observe(canvas);
    if (!still) observer.observe(hero);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      mark.onload = null;
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [still]);

  return <canvas ref={field} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-75" />;
}
