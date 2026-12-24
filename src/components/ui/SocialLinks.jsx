import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import AppLink from "./AppLink";
import { site } from "@/src/data/site";

const icons = { github: FaGithub, linkedin: FaLinkedinIn, x: FaXTwitter };

export default function SocialLinks({ className = "" }) {
    const links = site.socials.filter((social) => social.href);
    if (links.length === 0) return null;

    return (
        <ul className={`social-links ${className}`.trim()}>
            {links.map(({ id, label, href }) => {
                const Icon = icons[id];
                return (
                    <li key={id}>
                        <AppLink href={href} className="social-link" aria-label={label}>
                            {Icon && <Icon size={16} aria-hidden="true" />}
                        </AppLink>
                    </li>
                );
            })}
        </ul>
    );
}