"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
    as: Tag = "div",
    delay = 0,
    className = "",
    style,
    children,
    ...props
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    io.disconnect(); // animate once
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        );

        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`wow-reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
            style={{ "--wow-delay": `${delay}s`, ...style }}
            {...props}
        >
            {children}
        </Tag>
    );
}