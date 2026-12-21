import { ArrowUpRight, Mail } from "lucide-react";
import AppLink from "@/src/components/ui/AppLink";
import Reveal from "@/src/components/ui/Reveal";
import { contact } from "@/src/data/contact";

export const metadata = {
    title: "Contact | Abdulmuiz Abdulgafar",
    description: contact.lede,
};

export default function ContactPage() {
    return (
        <main id="top">
            <section className="page-intro container-wide">
                <Reveal>
                    <span className="section-kicker">{contact.kicker}</span>
                    <h1 className="page-title">{contact.title}</h1>
                    <p className="page-lede">{contact.lede}</p>
                </Reveal>
            </section>

            <section className="contact-page container-wide">
                <Reveal>
                    <span className="eyebrow">
                        <Mail size={16} aria-hidden="true" />
                        {contact.emailLabel}
                    </span>
                    <p className="mt-2 text-sm text-muted-foreground">{contact.emailNote}</p>

                    <AppLink href={`mailto:${contact.email}`} className="contact-email">
                        {contact.email}
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </AppLink>
                </Reveal>

                <Reveal>
                    <dl className="contact-details">
                        {contact.details.map(({ label, value }) => (
                            <div key={label} className="contact-detail-row">
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </section>
        </main>
    );
}