import Link from "next/link"
import { ArrowRight, ArrowUpRight, Sparkles, Layers } from "lucide-react"
export default function HeroSection() {
    return (
        <section className="hero-section container-wide">
            <div className="hero-grid">
                <div className="reveal reveal-visible">
                    <span className="hero-kicker">
                        Frontend engineer · Product-minded builder
                    </span>

                    <h1 className="hero-title">
                        Abdulmuiz Abdulgafar
                        <span className="hero-dot">
                            .
                        </span>
                    </h1>

                    <p className="hero-role">
                        Frontend Engineer
                    </p>

                    <p className="hero-copy">
                        I build clear, considered interfaces for products that make people’s work feel easier.
                    </p>


                    <div className="hero-actions">
                        <Link
                            href={``}
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 rounded-sm shadow-none"

                        >
                            Explore selected work
                            <ArrowRight />
                        </Link>


                        <Link
                            href={``}
                            className="text-action"
                        >
                            Get in touch
                            <ArrowUpRight />
                        </Link>
                    </div>

                    <p className="hero-note">
                        <span className="hero-note-mark">
                            <Sparkles size={14} />
                        </span>
                        Product-minded thinking, with care in the details.
                    </p>
                </div>

                <div className="reveal hero-artwork reveal-visible">
                    <div className="project-preview project-preview--northstar">

                        <div className="preview-window">
                            <div className="preview-topbar">
                                <div className="preview-topbar-brand">
                                    <span className="preview-brand-mark"></span>
                                    <span>northstar</span>
                                </div>


                                <span className="preview-dots">
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </span>
                            </div>


                            <div className="preview-layout">
                                <aside className="preview-rail">
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </aside>

                                <div className="preview-main">
                                    <div className="preview-main-heading">
                                        <div>
                                            <span className="preview-overline">
                                                YOUR OVERVIEW
                                            </span>

                                            <strong>Good morning</strong>
                                        </div>

                                        <span className="preview-avatar">
                                            AA
                                        </span>
                                    </div>

                                    <div className="preview-metrics">
                                        <div className="preview-metric">
                                            <span className="preview-metric-label">
                                                Cash flow
                                            </span>

                                            <span className="preview-skeleton preview-skeleton--wide"></span>

                                            <span className="preview-skeleton preview-skeleton--short"></span>
                                        </div>

                                        <div className="preview-metric">
                                            <span className="preview-metric-label">
                                                Upcoming
                                            </span>

                                            <span className="preview-skeleton preview-skeleton--wide"></span>

                                            <span className="preview-skeleton preview-skeleton--short"></span>
                                        </div>

                                        <div className="preview-metric">
                                            <span className="preview-metric-label">
                                                Savings
                                            </span>

                                            <span className="preview-skeleton preview-skeleton--wide"></span>

                                            <span className="preview-skeleton preview-skeleton--short"></span>
                                        </div>
                                    </div>

                                    <div className="preview-chart">
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                        <span className="preview-bar"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    <div className="hero-artwork-note">
                        <Layers size={15} fill="none" />
                        Clear hierarchy, considered detail
                    </div>
                </div>
            </div>
        </section>
    )
}