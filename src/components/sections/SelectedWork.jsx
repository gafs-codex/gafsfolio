import { ArrowRight } from "lucide-react";
import ButtonLink from "../ui/ButtonLink";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../projects/ProjectCard";
import { projects } from "@/src/data/project";
import { site } from "@/src/data/site";


export default function SelectedWork() {
    return (
        <section id="work" className="section-band section-band--line">
            <div className="container-wide">
                <Reveal>
                    <SectionHeading
                        kicker="Selected work"
                        title="Interfaces with a point of view."
                        description="Live projects across commerce, payment infrastructure, student life, and education."
                    />
                </Reveal>

                <Reveal className="project-grid">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </Reveal>

                {site.links.projects && (
                    <div className="mt-8 flex justify-center">
                        <ButtonLink href={site.links.projects} variant="outline">
                            View all projects <ArrowRight />
                        </ButtonLink>
                    </div>
                )}
            </div>
        </section>
    );
}