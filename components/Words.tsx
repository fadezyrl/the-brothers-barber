"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Words() {
  const { copy } = useLanguage();
  const [index, setIndex] = useState(0);
  const total = copy.testimonials.length;
  const active = copy.testimonials[index];

  const show = (next: number) => {
    setIndex((next + total) % total);
  };

  return (
    <section
      id="words"
      className="dk"
      aria-roledescription="carousel"
      aria-label={copy.testimonialsLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          show(index + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(index - 1);
        }
      }}
    >
      <div className="words-stage">
        {copy.testimonials.map((item, itemIndex) => (
          <blockquote
            key={item.source}
            className={itemIndex === index ? "is-active" : undefined}
            aria-hidden={itemIndex !== index}
          >
            <p>{item.quote}</p>
            <footer>{item.source}</footer>
          </blockquote>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {active.quote} {active.source}
      </p>
      <div className="words-nav">
        <button type="button" onClick={() => show(index - 1)}>
          {copy.previous}
        </button>
        <span>
          {index + 1} / {total}
        </span>
        <button type="button" onClick={() => show(index + 1)}>
          {copy.next}
        </button>
      </div>
    </section>
  );
}
