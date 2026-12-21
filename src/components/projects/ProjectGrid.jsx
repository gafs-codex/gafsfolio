import Reveal from "../ui/Reveal";
import ProjectCard from "./ProjectCard";
import { projects as allProjects } from "@/src/data/project";

export default function ProjectGrid({ projects = allProjects }) {
    return (
        <Reveal className="project-grid">
            {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </Reveal>
    );
}