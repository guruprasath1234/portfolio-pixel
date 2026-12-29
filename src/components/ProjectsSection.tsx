import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="wrap">
      <h2>Projects</h2>
      <div className="grid">
        {PROJECTS.map((project) => (
          <article className="box" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <a
              className="btn"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Play demo
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
