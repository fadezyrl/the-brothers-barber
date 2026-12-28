"use client";

import HeroMotion from "@/components/HeroMotion";
import HeroVideo from "@/components/HeroVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { heroPhoto, heroVideo, photos } from "@/lib/content";

export default function Hero() {
  const { copy } = useLanguage();

  return (
    <>
      <section id="hero" className="dk">
        <div>
          <h1>
            {copy.hero.lines.map((line) => (
              <i key={line}>
                <b>{line}</b>
              </i>
            ))}
          </h1>
          <div className="part" />
          <p className="lede">{copy.hero.lede}</p>
          <a className="btn" href="#book">
            {copy.bookAppointment}
          </a>
        </div>
        <HeroVideo
          src={heroVideo}
          poster={photos[heroPhoto].src}
          label={copy.hero.video}
        />
      </section>
      <HeroMotion />
    </>
  );
}
