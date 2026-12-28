"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function Awards() {
  const { copy } = useLanguage();

  return (
    <section id="awards">
      <h2>{copy.awardsHeading}</h2>
      <dl>
        {copy.awards.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
