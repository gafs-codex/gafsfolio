import Link from "next/link"
import { ArrowRight, ArrowUpRight, Sparkles, Layers } from "lucide-react"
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
                                                    <div class="preview-metric">
                                                        <span class="preview-metric-label">Wallets</span>
                                                        <span class="preview-skeleton preview-skeleton--wide"></span>
                                                        <span class="preview-skeleton preview-skeleton--short"></span>
                                                    </div>


                                                    <div class="preview-metric">
                                                        <span class="preview-metric-label">Checkout</span>
                                                        <span class="preview-skeleton preview-skeleton--wide"></span>
                                                        <span class="preview-skeleton preview-skeleton--short"></span>
                                                    </div>

                                                    <div class="preview-metric">
                                                        <span class="preview-metric-label">Events</span>
                                                        <span class="preview-skeleton preview-skeleton--wide"></span>
                                                        <span class="preview-skeleton preview-skeleton--short"></span>
                                                    </div>
                                                </div>


                                                <div className="preview-list">
                                                    <div class="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div class="preview-list-row">
                                                        <span></span>
                                                        <span></span>
                                                    </div>

                                                    <div class="preview-list-row">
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


                        <article className="project-card"></article>


                        <article className="project-card"></article>
                    </div>

                    <div className="mt-8 flex justify-center">

                    </div>

                </div>
            </section>
        </main>
    )
}