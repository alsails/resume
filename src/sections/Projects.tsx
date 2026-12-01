import ProjectCard from "../components/ProjectCard";
import ProjectDialog from "../components/ProjectDialog";
import { useState } from "react";
import type Project from "../types/Project";
import projects from "../data/projects";
import "../styles/components/projects.scss";

function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <section id="projects">
      <div className="projects__heading">
        <h2>Проекты</h2>
        <a href="https://github.com/alsails?tab=repositories" target="_blank" rel="noopener noreferrer">
          Все проекты на GitHub
        </a>
      </div>
      <div className="projects__grid">
        {projects.map((project) => (
          <ProjectCard key={project.url} project={project} onDetails={() => setSelectedProject(project)} />
        ))}
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}

export default Projects;
