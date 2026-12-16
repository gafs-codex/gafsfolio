import Link from "next/link";

const isWebAddress = (href) => /^https?:\/\//.test(href);
const isPlainLink = (href) => /^(mailto|tel):/.test(href);

export default function AppLink({ href, children, ...props }) {
    if (isWebAddress(href)) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                {children}
            </a>
        );
    }
    if (isPlainLink(href)) {
        return <a href={href} {...props}>{children}</a>;
    }
    return <Link href={href} {...props}>{children}</Link>;
}