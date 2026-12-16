import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { capabilities } from "@/src/data/capabilities";

export default function Capabilities() {
    return (
        <section className="section-band">
            <div className="container-wide">
                <Reveal>
                    <SectionHeading
                        kicker="How I think"
                        title="Good frontend is part of the product."
                        description="Strong interfaces balance useful information, human pacing, and the craft of a reliable implementation."
                    />
                </Reveal>

                <div className="capability-strip">
                    {capabilities.map(({ title, text }) => (
                        <Reveal key={title} className="capability-item">
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}