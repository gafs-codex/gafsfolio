import { ArrowUpRight } from "lucide-react";
import AppLink from "../ui/AppLink";
import ProjectPreview from "./ProjectPreview";

function Detail({ label, value }) {
    return (
        <div>
            <span className="project-detail-label">{label}</span>
            <span className="project-detail-value">{value}</span>
        </div>
    );
}

export default function ProjectCard({ project, index }) {
    const { category, title, description, focus, status, tags, href, preview } = project;
    const number = String(index + 1).padStart(2, "0");

    return (
        <article className="project-card">
            <div className="project-card-visual">
                <ProjectPreview preview={preview} showLabel />
            </div>

            <div className="project-card-content">
                <div className="project-card-labels">
                    <span>{number} / {category}</span>
                    {href && (
                        <AppLink href={href} className="project-visit-link" aria-label={`Visit ${title}`}>
                            Visit project <ArrowUpRight size={14} />
                        </AppLink>
                    )}
                </div>

                <h3 className="project-card-title">{title}</h3>
                <p className="project-card-description">{description}</p>

                <div className="project-card-details">
                    <Detail label="Focus" value={focus} />
                    <Detail label="Status" value={status} />
                </div>

                <ul className="project-tags">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
            </div>
        </article>
    );
}