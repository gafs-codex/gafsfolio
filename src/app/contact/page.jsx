import { ArrowUpRight, Mail } from "lucide-react";
import AppLink from "@/src/components/ui/AppLink";
import Reveal from "@/src/components/ui/Reveal";
import SocialLinks from "@/src/components/ui/SocialLinks";
import ContactForm from "@/src/components/contact/ContactForm";
import { contact } from "@/src/data/contact";

export const metadata = {
    title: "Contact | Abdulmuiz Abdulgafar",
    description: contact.lede,
};

export default function ContactPage() {
    return (
        <main id="top">
            <Reveal>
                <section className="page-intro container-wide">

                    <span className="section-kicker">{contact.kicker}</span>
                    <h1 className="page-title">{contact.title}</h1>
                    <p className="page-lede">{contact.lede}</p>
                </section>
            </Reveal>

            <section className="contact-page contact-page--split container-wide">
                {/* Left column: details, email, and social links */}
                <Reveal className="contact-info">

                    <dl className="contact-details">
                        {contact.details.map(({ label, value }) => (
                            <div key={label} className="contact-detail-row">
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>

                    <span className="eyebrow">
                        <Mail size={16} aria-hidden="true" />
                        {contact.emailLabel}
                    </span>
                    <p className="mt-2 text-sm text-muted-foreground">{contact.emailNote}</p>

                    <AppLink href={`mailto:${contact.email}`} className="contact-email">
                        {contact.email}
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </AppLink>

                    <SocialLinks className="contact-socials" />


                </Reveal>

                {/* Right column: message form card */}
                <Reveal>
                    <ContactForm email={contact.email} />
                </Reveal>
            </section>
        </main>
    );
}