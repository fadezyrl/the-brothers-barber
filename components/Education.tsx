"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Photo from "@/components/Photo";
import { educationPhoto, photos } from "@/lib/content";

export default function Education() {
  const { copy } = useLanguage();

  return (
    <section id="edu">
      <h2>{copy.eduHeading}</h2>
      <div className="grid workshop">
        <Photo
          src={photos[educationPhoto].src}
          alt={copy.photos[educationPhoto]}
          sizes="(max-width: 980px) 100vw, 80vw"
        />
      </div>
      <dl>
        {copy.education.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
