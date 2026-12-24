import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { focusAreas } from "@/src/data/about";

export default function FocusAreas() {
    return (
        <section className="skills-section">
            <div className="container-wide">
                <Reveal>
                    <SectionHeading kicker="Areas of focus" title="A thoughtful mix of craft and clarity." />
                </Reveal>

                <div className="skills-grid">
                    {focusAreas.map(({ title, header, text }) => (
                        <Reveal key={title} className="skill-group">
                            <h3>{title}</h3>

                            <h4 className="text-[12px] underline">{header}</h4>
                            <p>{text}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}