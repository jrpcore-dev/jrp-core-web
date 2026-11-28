"use client";

import { Fragment, useEffect, useRef } from "react";

export function SectionTitleWords({
  text,
  accent,
  accentClassName,
}: {
  text: string;
  accent?: string;
  accentClassName?: string;
}) {
  const title = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = title.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.titleRevealed = "";
      observer.disconnect();
    }, { threshold: 0.25 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");
  const accentWords = accent?.split(" ");

  const renderWords = (items: string[], offset = 0) =>
    items.map((word, index) => (
      <Fragment key={index}>
        {index > 0 && " "}
        <span
          className={`section-title-word inline-block ${offset ? "section-title-accent" : "hero-title-gradient"}`}
          style={{ animationDelay: `${(offset + index) * 45}ms` }}
        >
          {word}
        </span>
      </Fragment>
    ));

  return (
    <span ref={title} className="block">
      {renderWords(words)}
      {accentWords && (
        <>
          {" "}
          <span className={accentClassName}>{renderWords(accentWords, words.length)}</span>
        </>
      )}
    </span>
  );
}
