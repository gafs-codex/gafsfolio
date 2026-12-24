import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { toolbox } from "@/src/data/home";

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const ICONS = {
    javascript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
    react: `${DEVICON_BASE}/react/react-original.svg`,
    nextjs: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    tailwindcss: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
    vitejs: `${DEVICON_BASE}/vitejs/vitejs-original.svg`,
    reactrouter: `${DEVICON_BASE}/reactrouter/reactrouter-original.svg`,
    supabase: `${DEVICON_BASE}/supabase/supabase-original.svg`,
    postgresql: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
    nodejs: `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
    express: `${DEVICON_BASE}/express/express-original.svg`,
    github: `${DEVICON_BASE}/github/github-original.svg`,
    stripe: `${DEVICON_BASE}/stripe/stripe-original.svg`,
    redux: `${DEVICON_BASE}/redux/redux-original.svg`,
    bootstrap: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg`,
    webpack: `${DEVICON_BASE}/webpack/webpack-original.svg`,
    jasmine: `${DEVICON_BASE}/jasmine/jasmine-original.svg`,
    figma: `${DEVICON_BASE}/figma/figma-original.svg`,
    vercel: `${DEVICON_BASE}/vercel/vercel-original.svg`,
    kubernetes: `${DEVICON_BASE}/kubernetes/kubernetes-original.svg`,
};

export default function Toolbox() {
    return (
        <section id="toolbox" className="section-band section-band--line">
            <div className="container-wide">
                <Reveal>
                    <SectionHeading
                        kicker="Tools"
                        title="What I build with."
                        description="The technologies I use every day, the ones I’ve shipped with, and the ones I’ve only explored."
                    />
                </Reveal>

                <div className="toolbox-grid">
                    {toolbox.map(({ title, note, items }) => (
                        <Reveal key={title} className="toolbox-group">
                            <h3>
                                {title}
                                <small>{note}</small>
                            </h3>

                            <ul className="tool-card-list">
                                {items.map((item) => {
                                    const isObj = typeof item === "object";
                                    const name = isObj ? item.name : item;
                                    const role = isObj ? item.role : "";
                                    const iconUrl = isObj && item.icon ? ICONS[item.icon] : null;

                                    return (
                                        <li key={name} className="tool-card">
                                            <span className="tool-card__icon" aria-hidden="true">
                                                {iconUrl ? (
                                                    <img src={iconUrl} alt="" loading="lazy" height={20} width={20} />
                                                ) : (
                                                    <span>{name.slice(0, 2).toUpperCase()}</span>
                                                )}
                                            </span>
                                            <span className="tool-card__meta">
                                                <strong>{name}</strong>
                                                {role && <small>{role}</small>}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}