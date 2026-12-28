"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Photo from "@/components/Photo";
import { photos, services } from "@/lib/content";

export default function Services() {
  const { copy } = useLanguage();

  return (
    <section id="services">
      <h2>{copy.servicesHeading}</h2>
      {services.map((service, index) => (
        <div className="row" key={service.photo}>
          <Photo
            src={photos[service.photo].src}
            alt={copy.photos[service.photo]}
            sizes="(max-width: 760px) 90px, 25vw"
          />
          <h3>{copy.services[index].name}</h3>
          <p>
            {copy.services[index].duration} · {copy.services[index].price}
          </p>
        </div>
      ))}
    </section>
  );
}
