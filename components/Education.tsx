import Photo from "@/components/Photo";
import { educationItems, educationPhoto } from "@/lib/content";

export default function Education() {
  return (
    <section id="edu">
      <h2>Beyond the chair</h2>
      <div className="grid workshop">
        <Photo
          src={educationPhoto.src}
          alt={educationPhoto.alt}
          sizes="(max-width: 980px) 100vw, 80vw"
        />
      </div>
      <dl>
        {educationItems.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
