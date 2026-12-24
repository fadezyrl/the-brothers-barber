import { tools } from "@/lib/content";

export default function Tools() {
  return (
    <section id="tools">
      <h2>On the bench</h2>
      <ul>
        {tools.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
