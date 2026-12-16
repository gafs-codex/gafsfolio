export default function SectionHeading({ kicker, title, description }) {
    return (
        <div className="section-heading">
            <div>
                <span className="section-kicker">{kicker}</span>
                <h2 className="section-title">{title}</h2>
            </div>
            {description && (
                <div className="section-description">
                    <p>{description}</p>
                </div>
            )}
        </div>
    );
}