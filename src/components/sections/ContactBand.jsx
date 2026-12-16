import { ArrowRight } from "lucide-react";
import ButtonLink from "../ui/ButtonLink";
import { site } from "@/src/data/site";

export default function ContactBand() {
    return (
        <section id="contact" className="contact-band">
            <div className="container-wide contact-band-inner">
                <div>
                    <span className="section-kicker">Have a good one in mind?</span>
                    <h2>Let’s make the next screen matter.</h2>
                </div>

                <ButtonLink href={site.links.contact} variant="light">
                    Get in touch <ArrowRight />
                </ButtonLink>
            </div>
        </section>
    );
}