import { useMemo } from "react";
import { filterProjects, projectFilters, projects } from "../../model/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function ProjectGrid({ activeFilter, onSelectFilter }) {
  const visibleProjects = useMemo(() => filterProjects(projects, activeFilter), [activeFilter]);

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrar proyectos">
        {projectFilters.map((filter) => (
          <button
            className={activeFilter === filter ? "filter-button is-active" : "filter-button"}
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => onSelectFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </>
  );
}
