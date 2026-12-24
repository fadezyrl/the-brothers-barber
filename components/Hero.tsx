import HeroMotion from "@/components/HeroMotion";
import Photo from "@/components/Photo";
import { heroCopy } from "@/lib/content";

export default function Hero() {
  return (
    <>
      <section id="hero" className="dk">
        <div>
          <h1>
            {heroCopy.lines.map((line) => (
              <i key={line}>
                <b>{line}</b>
              </i>
            ))}
          </h1>
          <div className="part" />
          <p className="lede">{heroCopy.lede}</p>
          <a className="btn" href="#book">
            Book appointment
          </a>
        </div>
        <Photo
          src={heroCopy.photo.src}
          alt={heroCopy.photo.alt}
          sizes="(max-width: 980px) 100vw, 42vw"
          preload
        />
      </section>
      <HeroMotion />
    </>
  );
}
