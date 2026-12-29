import { JOURNEY_STEPS } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section id="journey" className="wrap">
      <h2>Journey</h2>
      <ol className="path">
        {JOURNEY_STEPS.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.details}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
