import { useEffect, useRef } from "react";
import type Project from "../types/Project";
import "../styles/components/project-dialog.scss";

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="project-dialog__header">
        <div>
          <p className="project-dialog__type">{project.type}</p>
          <h2 id="project-dialog-title">{project.title}</h2>
        </div>
        <button className="project-dialog__close" type="button" onClick={onClose} aria-label="Закрыть окно">×</button>
      </div>
      <div className="project-dialog__body">
        <img className="project-dialog__image" src={project.image} alt={project.imageAlt} />
        <h3>О проекте</h3>
        <p>{project.overview}</p>
        <h3>Моя роль</h3>
        <p>{project.role}</p>
        <h3>Что реализовано</h3>
        <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <h3>Технологии</h3>
        <ul className="project-dialog__technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-dialog__links">
          {project.siteUrl && <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">Открыть сайт</a>}
          <a className="project-dialog__github" href={project.url} target="_blank" rel="noopener noreferrer">Код на GitHub</a>
        </div>
      </div>
    </dialog>
  );
}

export default ProjectDialog;
