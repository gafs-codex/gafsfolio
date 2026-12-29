import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
// import AppLink from "@/components/ui/AppLink";
import AppLink from "../ui/AppLink";
import ButtonLink from "../ui/ButtonLink";
import Reveal from "../ui/Reveal";
import ProjectPreview from "../projects/ProjectPreview";
import SocialLinks from "../ui/SocialLinks";
import { heroPreview, site } from "@/src/data/site";

export default function Hero() {
    return (
        <section className="hero-section container-wide">
            <div className="hero-grid">
                <Reveal>
                    <span className="hero-kicker">{site.kicker}</span>

                    <h1 className="hero-title">
                        {site.name}
                        <span className="hero-dot">.</span>
                    </h1>

                    <h3 className="gaf">
                        Call me <strong><i>Gaf</i></strong> for short
                    </h3>

                    <p className="hero-role">{site.role}</p>
                    <p className="hero-copy">{site.intro}</p>

                    <div className="hero-actions">
                        <ButtonLink href={site.links.work}>
                            Explore selected work <ArrowRight />
                        </ButtonLink>
                        <AppLink href={site.links.contact} className="text-action">
                            Get in touch <ArrowUpRight size={16} />
                        </AppLink>
                    </div>

                    <p className="hero-note">
                        <span className="hero-note-mark"><Sparkles size={14} /></span>
                        Product-minded thinking, with care in the details.
                    </p>

                    <SocialLinks className="hero-socials" />
                </Reveal>

                <Reveal className="hero-artwork">
                    <ProjectPreview preview={heroPreview} />
                    <div className="hero-artwork-note">
                        <Layers size={15} />
                        Clear hierarchy, considered detail
                    </div>
                </Reveal>
            </div>
        </section>
    );
}