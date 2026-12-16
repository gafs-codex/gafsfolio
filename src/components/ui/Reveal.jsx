"use client";

import { useEffect, useRef } from "react";

export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (!("IntersectionObserver" in window)) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: no flash

        el.classList.add("reveal-pending");
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("reveal-visible");
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>
            {children}
        </Tag>
    );
}