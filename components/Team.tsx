import Photo from "@/components/Photo";
import { teamMembers, teamPhoto } from "@/lib/content";

export default function Team() {
  return (
    <section id="team">
      <h2>Meet the Brothers</h2>
      <Photo
        className="group"
        src={teamPhoto.src}
        alt={teamPhoto.alt}
        sizes="100vw"
      />
      <div className="people">
        {teamMembers.map((member, index) => (
          <div key={`${member.name}-${index}`}>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
