"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Photo from "@/components/Photo";
import { photos, studioShots } from "@/lib/content";

export default function Studio() {
  const { copy } = useLanguage();

  return (
    <section id="studio">
      <h2>{copy.studioHeading}</h2>
      {studioShots.map((shot) => (
        <Photo
          key={shot}
          src={photos[shot].src}
          alt={copy.photos[shot]}
          sizes="(max-width: 980px) 100vw, 66vw"
        />
      ))}
    </section>
  );
}
