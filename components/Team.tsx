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
        sizes="100vw"
      />
      <div className="people">
        {teamMembers.map((member, index) => (
          <div key={member.name}>
            <h3>{member.name}</h3>
            <p>{copy.teamRoles[index]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
