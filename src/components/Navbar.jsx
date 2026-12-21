import Link from "next/link"
import { ArrowUpRight } from 'lucide-react';

const links = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
]
export default function Navbar() {
    return (
        <header className="site-header">
            <div className="container-wide header-inner">
                <Link
                    href={`/`}
                    className="wordmark active"
                >
                    <span className="wordmark-mark">AA</span>
                    <span className="">Abdulmuiz Abdulgafar</span>
                </Link>


                <nav className="primary-nav">
                    {links.map((link) => {
                        return <Link
                            key={link.href}
                            className="nav-link"
                            href={link.href}
                        >
                            {link.label}
                        </Link>
                    })}
                </nav>

                <div className="header-action">
                    <Link
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-8 rounded-md px-3 text-xs"
                        href={``}
                    >
                        Let’s talk
                        <ArrowUpRight />
                    </Link>
                </div>
            </div>
        </header>
    )
}