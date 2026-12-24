import { ArrowUp } from "lucide-react";
import { site } from "@/src/data/site";
import SocialLinks from "../ui/SocialLinks";

export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="container-wide footer-inner">
                <span>© {site.year} {site.name}</span>
                <SocialLinks />
                <a href="#top" className="footer-top-link">
                    Back to top <ArrowUp size={14} />
                </a>
            </div>
        </footer>
    );
}