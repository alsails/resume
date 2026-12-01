import type Project from "../types/Project";

function ProjectCard({ project, onDetails }: { project: Project; onDetails: () => void }) {
  return (
    <article className="project-card">
      <button
        className="project-card__details"
        type="button"
        onClick={onDetails}
        aria-label={`Подробнее о проекте ${project.title}`}
      />
      <div className="project-card__preview">
        <img
          className="project-card__image"
          src={project.image}
          alt={project.imageAlt}
        />
      </div>
      <div className="project-card__content">
        <div className="project-card__heading">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__type">{project.type}</p>
        </div>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__technologies">
          {project.technologies.map((technology) => (
            <li className="project-card__technology" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        <span className="project-card__hint" aria-hidden="true">Подробнее о проекте</span>
      </div>
    </article>
  );
}

export default ProjectCard;
