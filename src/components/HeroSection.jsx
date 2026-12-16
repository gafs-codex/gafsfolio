import Link from "next/link"
import { ArrowRight, ArrowUpRight, ArrowUp, Sparkles, Layers } from "lucide-react"
export default function HeroSection() {
    return (
        <main className="main-content">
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

            <section className="section-band section-band--line">

                <div className="container-wide">
                    <div className="reveal reveal-visible">
                        <div className="section-heading">
                            <div>
                                <span className="section-kicker">
                                    Selected work
                                </span>
                                <h2 className="section-title">
                                    Interfaces with a point of view.
                                </h2>
                            </div>

                            <div className="section-description">
                                <p>
                                    Live projects across commerce, payment infrastructure, student life, and education.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="reveal project-grid reveal-visible">
                        <article className="project-card">
                            <div className="project-card-visual">
                                <div className="project-preview project-preview--northstar">
                                    <span className="preview-study-label">
                                        Interface illustration
                                    </span>

                                    <div className="preview-window">
                                        <div className="preview-topbar">
                                            <div className="preview-topbar-brand">
                                                <span className="preview-brand-mark"></span>
                                                <span>Meridian</span>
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
                                                        <span className="preview-overline">YOUR STORE</span>
                                                        <strong>Discover something good</strong>
                                                    </div>

                                                    <span className="preview-avatar">
                                                        AA
                                                    </span>
                                                </div>

                                                <div className="preview-metrics">
                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            New arrivals
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>

                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            Collections
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            Popular
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>
                                                </div>

                                                <div className="preview-chart">
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="project-card-content">
                                <div className="project-card-labels">
                                    <span>01  / Commerce</span>

                                    <Link href={``} className="project-visit-link">
                                        Visit project <ArrowUpRight size={14} />
                                    </Link>
                                </div>

                                <h2 className="project-card-title">
                                    Meridian Stores
                                </h2>

                                <p className="project-card-description">
                                    A storefront experience for discovering products and moving through a modern checkout.
                                </p>

                                <div className="project-card-details">
                                    <div>
                                        <span className="project-detail-label">Focus</span>
                                        <span className="project-detail-value">E-commerce experience</span>
                                    </div>


                                    <div>
                                        <span className="project-detail-label">Status</span>
                                        <span className="project-detail-value">Live online</span>
                                    </div>
                                </div>

                                <ul className="project-tags">
                                    <li>Commerce</li>
                                    <li>Frontend</li>
                                    <li>Customer experience</li>
                                </ul>
                            </div>
                        </article>


                        <article className="project-card">

                            <div className="project-card-visual">
                                <div className="project-preview project-preview--relay">
                                    <span className="preview-study-label">Interface illustration</span>

                                    <div className="preview-window">
                                        <div className="preview-topbar">
                                            <div className="preview-topbar-brand">
                                                <span className="preview-brand-mark"></span>
                                                <span>testpay</span>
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
                                                        <span className="preview-overline">PAYMENTS</span>
                                                        <strong>Your payment flow</strong>
                                                    </div>
                                                    <span className="preview-avatar">AA</span>
                                                </div>


                                                <div className="preview-metrics">
                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Wallets</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Checkout</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>

                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Events</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>
                                                </div>


                                                <div className="preview-list">
                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>



                            <div className="project-card-content">
                                <div className="project-card-labels">
                                    <span>02  / Developer tools</span>

                                    <Link href={``} className="project-visit-link">
                                        Visit project <ArrowUpRight size={14} />
                                    </Link>
                                </div>

                                <h2 className="project-card-title">
                                    Testpay
                                </h2>

                                <p className="project-card-description">
                                    A payment sandbox with test tokens, wallets, hosted payment links, signed webhooks, and a REST API.
                                </p>

                                <div className="project-card-details">
                                    <div>
                                        <span className="project-detail-label">Focus</span>
                                        <span className="project-detail-value">Payment Workflows</span>
                                    </div>


                                    <div>
                                        <span className="project-detail-label">Status</span>
                                        <span className="project-detail-value">Live online</span>
                                    </div>
                                </div>

                                <ul className="project-tags">
                                    <li>Payments</li>
                                    <li>Rest Api</li>
                                    <li>Webhooks</li>
                                </ul>
                            </div>
                        </article>


                        <article className="project-card">
                            <div className="project-card-visual">
                                <div className="project-preview project-preview--fieldnote">
                                    <span className="preview-study-label">Interface illustration</span>


                                    <div className="preview-window">
                                        <div className="preview-topbar">
                                            <div className="preview-topbar-brand">
                                                <span className="preview-dots"></span>
                                                <span>sync</span>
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
                                                        <span className="preview-overline">CAMPUS LIFE</span>
                                                        <strong>Everything, in one sync</strong>
                                                    </div>

                                                    <span className="preview-avatar">AA</span>
                                                </div>

                                                <div className="preview-metrics">
                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Stay</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Eat</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">Explore</span>
                                                        <span className="preview-skeleton preview-skeleton--wide"></span>
                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>
                                                </div>


                                                <div className="preview-list">
                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div className="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="project-card-content">
                                <div className="project-card-labels">
                                    <span>
                                        03 / Student marketplace
                                    </span>

                                    <Link href={``} className="project-visit-link">
                                        Visit project <ArrowUpRight size={14} />
                                    </Link>
                                </div>

                                <h2 className="project-card-title">Sync</h2>

                                <p className="project-card-description">
                                    A verified marketplace bringing student housing, food, events, services, and campus life together.
                                </p>

                                <div className="project-card-details">
                                    <div>
                                        <span className="project-detail-label">Focus</span>
                                        <span className="project-detail-value">Campus discovery</span>
                                    </div>


                                    <div>
                                        <span className="project-detail-label">Status</span>
                                        <span className="project-detail-value">Live online</span>
                                    </div>
                                </div>

                                <ul className="project-tags">
                                    <li>Marketplace</li>
                                    <li>Discovery</li>
                                    <li>Community</li>
                                </ul>
                            </div>
                        </article>


                        <article className="project-card">
                            <div className="project-card-visual">
                                <div className="project-preview project-preview--grove">
                                    <span className="preview-study-label">
                                        Interface illustration
                                    </span>

                                    <div className="preview-window">
                                        <div className="preview-topbar">
                                            <div className="preview-topbar-brand">
                                                <span className="preview-brand-mark"></span>
                                                <span>Prexam</span>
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
                                                        <span className="preview-overline">Exam overview</span>
                                                        <strong>Built for exams</strong>
                                                    </div>

                                                    <span className="preview-avatar">
                                                        AA
                                                    </span>
                                                </div>

                                                <div className="preview-metrics">
                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            Question bank
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>

                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            In progress
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div className="preview-metric">
                                                        <span className="preview-metric-label">
                                                            Results
                                                        </span>

                                                        <span className="preview-skeleton preview-skeleton--wide"></span>

                                                        <span className="preview-skeleton preview-skeleton--short"></span>
                                                    </div>
                                                </div>

                                                <div className="preview-chart">
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                    <div className="preview-bar"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="project-card-content">
                                <div className="project-card-labels">
                                    <span>04  / Exam platform</span>

                                    <Link href={``} className="project-visit-link">
                                        Visit project <ArrowUpRight size={14} />
                                    </Link>
                                </div>

                                <h2 className="project-card-title">
                                    Prexam
                                </h2>

                                <p className="project-card-description">
                                    A school exam platform with reusable question banks, reviewed exams, timed sessions, and automatically marked results.
                                </p>

                                <div className="project-card-details">
                                    <div>
                                        <span className="project-detail-label">Focus</span>
                                        <span className="project-detail-value">Reliable assessment</span>
                                    </div>


                                    <div>
                                        <span className="project-detail-label">Status</span>
                                        <span className="project-detail-value">Live online</span>
                                    </div>
                                </div>

                                <ul className="project-tags">
                                    <li>EdTech</li>
                                    <li>Exam workflows</li>
                                    <li>Education</li>
                                </ul>
                            </div>
                        </article>
                    </div>

                    <div className="mt-8 flex justify-center">
                        <Link
                            href={``}
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-10 px-8 rounded-sm"
                        >
                            View all projects <ArrowRight />
                        </Link>
                    </div>

                </div>
            </section>

            <section className="section-band">
                <div className="container-wide">
                    <div className="reveal reveal-visible">
                        <div className="section-heading">
                            <div>
                                <span className="section-kicker">
                                    How I think
                                </span>

                                <h2 className="section-title">
                                    Good frontend is part of the product.
                                </h2>
                            </div>

                            <div className="section-description">
                                <p>Strong interfaces balance useful information, human pacing, and the craft of a reliable implementation.</p>
                            </div>
                        </div>
                    </div>


                    <div className="capability-strip">
                        <div className="reveal capability-item reveal-visible">
                            <h3>Clear before clever</h3>
                            <p>Make the important thing easy to see, then make the details feel considered.</p>
                        </div>

                        <div className="reveal capability-item reveal-visible">
                            <h3>Motion with a reason</h3>
                            <p>Use movement to clarify change and give interactions a natural rhythm.</p>
                        </div>

                        <div className="reveal capability-item reveal-visible">
                            <h3>Built for real use</h3>
                            <p>Keep accessibility, responsive behavior, and everyday states in the design.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-band">
                <div className="container-wide contact-band-inner">
                    <div>
                        <span className="section-kicker">
                            Have a good one in mind?
                        </span>

                        <h2>Let’s make the next screen matter.</h2>
                    </div>

                    <Link
                        href={``}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 h-10 rounded-md px-8 button-light"
                    >
                        Get in touch <ArrowRight size={24} />
                    </Link>
                </div>
            </section>

            <footer className="site-footer">
                <div className="container-wide footer-inner">
                    <span>© 2026 Abdulmuiz Abdulgafar</span>
                    <span>Thoughtful interfaces, carefully built.</span>
                    <Link href={`#top`} className="footer-top-link">
                        Back to top <ArrowUp size={14} />
                    </Link>
                </div>
            </footer>
        </main>
    )
}