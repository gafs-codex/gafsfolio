import { Code2, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Reveal from "@/src/components/ui/Reveal"
import SectionHeading from "@/src/components/ui/SectionHeading"
import ContactBand from "@/src/components/sections/ContactBand"
import ButtonLink from "@/src/components/ui/ButtonLink"
import { site } from "@/src/data/site"
export default function AboutPage() {
    return (
        <main className="main-content">
            <section className="page-intro container-wide">
                <div className="reveal reveal-visible">
                    <span className="section-kicker">A little about me</span>
                    <h1 className="page-title">Frontend with a product point of view.</h1>
                    <p className="page-lede">I care about how a product feels to use—and about the thoughtful engineering that makes that experience hold together.</p>
                </div>
            </section>

            <section className="container-wide about-grid">
                <div className="reveal about-statement reveal-visible">
                    <span className="about-statement-mark">
                        <Code2 size={22} />
                    </span>
                    <h2>Design-minded. Code-driven. Attentive to the details.</h2>
                </div>


                <div className="reveal about-copy reveal-visible">
                    <p>
                        I’m Abdulmuiz, a frontend engineer drawn to the moment a complex product starts to feel simple.
                    </p>

                    <p>
                        My focus is the seam between design intent and working software: information hierarchy, responsive behavior, accessible states, and motion that helps people understand what changed.
                    </p>


                    <p>
                        I’m especially interested in dashboards and workflow tools, where the right details can turn a crowded screen into a confident next step.
                    </p>
                    {/* 
                    <Link
                        href={``}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 mt-3 rounded-sm"
                    >
                        See selected work <ArrowUpRight size={24} />
                    </Link> */}
                    <ButtonLink href={site.links.contact} variant="outline">
                        See selected works<ArrowUpRight />
                    </ButtonLink>
                </div>
            </section>

            <section className="skills-section">
                <div className="container-wide">
                    <Reveal>
                        <SectionHeading
                            kicker="Areas of focus"
                            title="A thoughtful mix of craft and clarity."
                        // description="Strong interfaces balance useful information, human pacing, and the craft of a reliable implementation."
                        />
                    </Reveal>


                    <div className="skills-grid">
                        <div className="reveal skill-group reveal-visible">
                            <h3>Frontend engineering</h3>
                            <p>Modern interfaces · responsive layouts · accessible interactions</p>
                        </div>

                        <div className="reveal skill-group reveal-visible">
                            <h3>Interface craft</h3>
                            <p>Dashboards · workflow products · information hierarchy</p>
                        </div>

                        <div className="reveal skill-group reveal-visible">
                            <h3>Product thinking</h3>
                            <p>Design systems · purposeful motion · reliable interface states</p>
                        </div>
                    </div>
                </div>
            </section>

            <ContactBand />
        </main>
    )
}