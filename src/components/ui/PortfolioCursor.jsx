"use client";

import { useEffect, useRef } from "react";

// What makes the ring grow. Add data-cursor="hover" to anything else you want included.
const HOVER_TARGETS = 'a, button, [role="button"], summary, input, textarea, select, [data-cursor="hover"]';

export default function PortfolioCursor() {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Only for devices with a real mouse, and only if the visitor hasn't asked for less motion
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (!finePointer.matches || reduceMotion.matches) return;

        let frame = 0;
        let x = 0;
        let y = 0;

        // One style update per screen frame, however fast the mouse moves
        const paint = () => {
            frame = 0;
            el.style.setProperty("--cursor-x", `${x}px`);
            el.style.setProperty("--cursor-y", `${y}px`);
        };

        const onMove = (event) => {
            if (event.pointerType !== "mouse") return;
            x = event.clientX;
            y = event.clientY;
            if (!frame) frame = requestAnimationFrame(paint);
            el.dataset.visible = "true";
        };

        const onOver = (event) => {
            if (event.pointerType !== "mouse") return;
            const target = event.target instanceof Element ? event.target.closest(HOVER_TARGETS) : null;
            el.dataset.hovering = target ? "true" : "false";
        };

        const hide = () => {
            el.dataset.visible = "false";
            el.dataset.hovering = "false";
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        document.documentElement.addEventListener("mouseleave", hide);
        window.addEventListener("blur", hide);

        return () => {
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            document.documentElement.removeEventListener("mouseleave", hide);
            window.removeEventListener("blur", hide);
        };
    }, []);

    return (
        <div
            ref={ref}
            className="portfolio-cursor"
            aria-hidden="true"
            data-visible="false"
            data-hovering="false"
        />
    );
}