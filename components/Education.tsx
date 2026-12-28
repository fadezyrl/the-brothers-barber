"use client";

import HeroVideo from "@/components/HeroVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { educationPhoto, educationVideo, photos } from "@/lib/content";

export default function Education() {
  const { copy } = useLanguage();

  return (
    <section id="edu">
      <h2>{copy.eduHeading}</h2>
      <div className="grid workshop">
        <HeroVideo
          src={educationVideo}
          poster={photos[educationPhoto].src}
          label={copy.educationVideo}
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
