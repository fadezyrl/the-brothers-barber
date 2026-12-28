"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Photo from "@/components/Photo";
import {
  aboutDetailPhoto,
  aboutStudioPhoto,
  photos,
} from "@/lib/content";

export default function About() {
  const { copy } = useLanguage();

  return (
    <section id="about">
      <div className="grid">
        <Photo
          className="a"
          src={photos[aboutStudioPhoto].src}
          alt={copy.photos[aboutStudioPhoto]}
          sizes="(max-width: 980px) 100vw, 42vw"
        />
        <div className="t">
          <h2>{copy.about.heading}</h2>
          <p className="big">{copy.about.lead}</p>
          <p>{copy.about.story}</p>
          <div className="part" />
        </div>
        <Photo
          className="b"
          src={photos[aboutDetailPhoto].src}
          alt={copy.photos[aboutDetailPhoto]}
          sizes="(max-width: 980px) 100vw, 25vw"
        />
      </div>
    </section>
  );
}
