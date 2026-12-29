"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import AppLink from "./ui/AppLink";
import ButtonLink from "./ui/ButtonLink";
import ThemeToggle from "./ui/ThemeToggle";
import { site } from "../data/site";

const links = [
    { href: "/home", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

const RESUME_HREF = encodeURI("/Abdulmuiz Abdulgafar FEE Resume.pdf");

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    // close the menu after navigating
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // close on Escape
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="site-header">
            <div className="container-wide header-inner">
                <AppLink href="/home" className="wordmark" aria-label={`${site.name}, home`}>
                    <span className="wordmark-mark">AA</span>
                    <span>{site.name}</span>
                </AppLink>

                <nav
                    id="primary-nav"
                    className={`primary-nav ${open ? "is-open" : ""}`}
                    aria-label="Main"
                    data-open={open}
                >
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
                        href={RESUME_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-link"
                        onClick={() => setOpen(false)}
                    >
                        Resume
                    </a>
                </nav>

                <div className="header-tools">
                    <ButtonLink href="/contact" className="header-action">
                        Let’s talk <ArrowUpRight />
                    </ButtonLink>

                    <ThemeToggle />

                    <button
                        type="button"
                        className="menu-toggle"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="primary-nav"
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>
        </header>
    );
}