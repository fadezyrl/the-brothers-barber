"use client";

import HeroVideo from "@/components/HeroVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { photos, studioInteriorVideo, studioVideo } from "@/lib/content";

export default function Studio() {
  const { copy } = useLanguage();
  const poster = photos.studioInterior.src;

  return (
    <section id="studio">
      <h2>{copy.studioHeading}</h2>
      <HeroVideo
        src={studioInteriorVideo}
        poster={poster}
        label={copy.studioInteriorVideo}
      />
      <HeroVideo
        src={studioVideo}
        poster={poster}
        label={copy.studioVideo}
      />
    </section>
  );
}
