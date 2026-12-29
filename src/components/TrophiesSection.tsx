import { TROPHIES } from "@/data/portfolio";

export function TrophiesSection() {
  return (
    <section id="trophies" className="wrap">
      <h2>Trophies</h2>
      <div className="grid">
        {TROPHIES.map((group) => (
          <div className="box" key={group.title}>
            <h3>{group.title}</h3>
            {group.items.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
