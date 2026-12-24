import Photo from "@/components/Photo";
import { studioShots } from "@/lib/content";

export default function Studio() {
  return (
    <section id="studio">
      <h2>Inside the studio</h2>
      {studioShots.map((shot) => (
        <Photo
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          sizes="(max-width: 980px) 100vw, 66vw"
        />
      ))}
    </section>
  );
}
