import Photo from "@/components/Photo";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services">
      <h2>Signature services</h2>
      {services.map((service) => (
        <div className="row" key={service.photo.src}>
          <Photo
            src={service.photo.src}
            alt={service.photo.alt}
            sizes="(max-width: 760px) 90px, 25vw"
          />
          <h3>{service.name}</h3>
          <p>{service.price}</p>
        </div>
      ))}
    </section>
  );
}
