"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const [theme, setTheme] = useState(null); // null until mounted (avoids hydration mismatch)

    useEffect(() => {
        setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    }, []);

    const toggle = () => {
        const root = document.documentElement;
        root.classList.add("theme-fade");
        setTimeout(() => root.classList.remove("theme-fade"), 300);

        const next = theme === "dark" ? "light" : "dark";
        root.classList.toggle("dark", next === "dark");
        try {
            localStorage.setItem("theme", next);
        } catch { }
        setTheme(next);
    };

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
        >
            {theme && (isDark ? <Sun size={17} /> : <Moon size={17} />)}
        </button>
    );
}