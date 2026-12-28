"use client";

import HeroMotion from "@/components/HeroMotion";
import HeroVideo from "@/components/HeroVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { getBookingLinkProps } from "@/lib/booking";
import { heroPhoto, heroVideo, photos } from "@/lib/content";

export default function Hero() {
  const { copy } = useLanguage();
  const bookingLink = getBookingLinkProps();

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
          <p className="hero-year">{copy.hero.year}</p>
          <div className="part" />
          <p className="lede">{copy.hero.lede}</p>
          <a className="btn" {...bookingLink}>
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
