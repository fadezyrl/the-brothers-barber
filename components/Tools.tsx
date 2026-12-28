"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function Tools() {
  const { copy } = useLanguage();

  return (
    <section id="tools">
      <h2>{copy.toolsHeading}</h2>
      <ul>
        {copy.tools.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
