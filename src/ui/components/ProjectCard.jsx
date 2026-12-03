import ArrowIcon from "../icons/ArrowIcon.jsx";
import PixelIcon from "../icons/PixelIcon.jsx";

export default function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.featured ? " project-card--featured" : ""}`}>
      <div className="project-card__topline">
        <span>{project.number} / {project.category}</span>
        <ArrowIcon diagonal />
      </div>
      <div className="project-card__title">
        <PixelIcon name={project.icon} />
        <h3>
          <a href={project.href} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
      </div>
      <p className="project-card__description">{project.description}</p>
      <div className="project-card__tags" aria-label="Tecnologías y temas">
        {project.technologies.map((technology) => (
          <span key={technology.name}>
            {technology.icon && <PixelIcon name={technology.icon} />}
            {technology.name}
          </span>
        ))}
      </div>
      <a
        className="project-card__link"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Ver ${project.title} en GitHub`}
      >
        Explorar proyecto <ArrowIcon />
      </a>
    </article>
  );
}
