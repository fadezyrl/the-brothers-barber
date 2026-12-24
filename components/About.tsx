import Photo from "@/components/Photo";
import { aboutCopy } from "@/lib/content";

export default function About() {
  return (
    <section id="about">
      <div className="grid">
        <Photo
          className="a"
          src={aboutCopy.teamPhoto.src}
          alt={aboutCopy.teamPhoto.alt}
          sizes="(max-width: 980px) 100vw, 42vw"
        />
        <div className="t">
          <h2>{aboutCopy.heading}</h2>
          <p className="big">{aboutCopy.lead}</p>
          <p>{aboutCopy.needed}</p>
          <div className="part" />
        </div>
        <Photo
          className="b"
          src={aboutCopy.detailPhoto.src}
          alt={aboutCopy.detailPhoto.alt}
          sizes="(max-width: 980px) 100vw, 25vw"
        />
      </div>
    </section>
  );
}
