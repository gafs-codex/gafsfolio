import AppLink from "./AppLink";

const base =
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap px-8 text-sm font-medium cursor-pointer transition-colors " +
    "focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring " +
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
    primary: "rounded-sm bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "rounded-sm border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
    // "button-light" is styled by .contact-band .button-light in globals.css
    light: "button-light rounded-md bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
};

export default function ButtonLink({ href, variant = "primary", className = "", children, ...props }) {
    return (
        <AppLink href={href} className={`${base} ${variants[variant]} ${className}`.trim()} {...props}>
            {children}
        </AppLink>
    );
}