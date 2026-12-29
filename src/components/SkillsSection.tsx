import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="wrap">
      <h2>Inventory</h2>
      <div className="inv">
        {SKILL_GROUPS.map((group) => (
          <div className="row" key={group.category}>
            <h3>{group.category}</h3>
            <ul className="slots">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
