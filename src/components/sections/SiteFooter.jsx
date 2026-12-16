import { ArrowUp } from "lucide-react";
import { site } from "@/src/data/site";

export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="container-wide footer-inner">
                <span>© {site.year} {site.name}</span>
                <span>Thoughtful interfaces, carefully built.</span>
                <a href="#top" className="footer-top-link">
                    Back to top <ArrowUp size={14} />
                </a>
            </div>
        </footer>
    );
}