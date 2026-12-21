import { ArrowUpRight, Code2 } from "lucide-react";
import ButtonLink from "@/src/components/ui/ButtonLink";
import Reveal from "@/src/components/ui/Reveal";
import FocusAreas from "@/src/components/sections/FocusAreas";
import ContactBand from "@/src/components/sections/ContactBand";
import { about } from "@/src/data/about";

export const metadata = {
    title: "About | Abdulmuiz Abdulgafar",
    description: about.lede,
};

export default function AboutPage() {
    return (
        <main id="top">
            <section className="page-intro container-wide">
                <Reveal>
                    <span className="section-kicker">{about.kicker}</span>
                    <h1 className="page-title">{about.title}</h1>
                    <p className="page-lede">{about.lede}</p>
                </Reveal>
            </section>

            <section className="container-wide about-grid">
                <Reveal className="about-statement">
                    <span className="about-statement-mark">
                        <Code2 size={22} />
                    </span>
                    <h2>{about.statement}</h2>
                </Reveal>

                <Reveal className="about-copy">
                    {about.paragraphs.map((text) => (
                        <p key={text}>{text}</p>
                    ))}

                    <ButtonLink href="/#work" variant="outline" className="mt-3">
                        See selected work <ArrowUpRight />
                    </ButtonLink>
                </Reveal>
            </section>

            <FocusAreas />
            <ContactBand />
        </main>
    );
}