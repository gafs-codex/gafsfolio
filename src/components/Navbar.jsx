"use client";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import AppLink from "./ui/AppLink";
import ButtonLink from "./ui/ButtonLink";
import { site } from "../data/site";
import ThemeToggle from "./ui/ThemeToggle";

const links = [
    { href: "/home", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="site-header">
            <div className="container-wide header-inner">
                <AppLink href="/home" className="wordmark" aria-label={`${site.name}, home`}>
                    <span className="wordmark-mark">AA</span>
                    <span>{site.name}</span>
                </AppLink>

                <nav className="primary-nav" aria-label="Main">
                    {links.map(({ href, label }) => (
                        <AppLink
                            key={href}
                            href={href}
                            className={`nav-link ${isActive(href) ? "nav-link-active" : ""}`}
                            aria-current={isActive(href) ? "page" : undefined}
                        >
                            {label}
                        </AppLink>
                    ))}

                    <a
                        href="/Abdulmuiz Abdulgafar FEE Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-link"
                    >
                        Resume
                    </a>
                </nav>

                <div className="header-tools">
                    <ButtonLink href="/contact" className="header-action">
                        Let’s talk <ArrowUpRight />
                    </ButtonLink>

                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}