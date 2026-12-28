"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Photo from "@/components/Photo";
import { photos, teamMembers, teamPhoto } from "@/lib/content";

export default function Team() {
  const { copy } = useLanguage();

  return (
    <section id="team">
      <h2>{copy.teamHeading}</h2>
      <Photo
        className="group"
        src={photos[teamPhoto].src}
        alt={copy.photos[teamPhoto]}
        sizes="(max-width: 980px) 100vw, 480px"
      />
      <div className="people">
        {teamMembers.map((member, index) => (
          <div key={member.id}>
            <h3>{copy.teamMembers[index].name}</h3>
            <p>{copy.teamMembers[index].role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
