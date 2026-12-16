const range = (n) => Array.from({ length: n }, (_, i) => i);

export default function ProjectPreview({ preview, showLabel = false }) {
    const { theme, brand, overline, heading, metrics, body = "chart" } = preview;

    return (
        // Decorative illustration, so screen readers skip it
        <div className={`project-preview project-preview--${theme}`} aria-hidden="true">
            {showLabel && <span className="preview-study-label">Interface illustration</span>}

            <div className="preview-window">
                <div className="preview-topbar">
                    <div className="preview-topbar-brand">
                        <span className="preview-brand-mark" />
                        <span>{brand}</span>
                    </div>
                    <span className="preview-dots"><i /><i /><i /></span>
                </div>

                <div className="preview-layout">
                    <aside className="preview-rail">
                        {range(4).map((i) => <i key={i} />)}
                    </aside>

                    <div className="preview-main">
                        <div className="preview-main-heading">
                            <div>
                                <span className="preview-overline">{overline}</span>
                                <strong>{heading}</strong>
                            </div>
                            <span className="preview-avatar">AA</span>
                        </div>

                        <div className="preview-metrics">
                            {metrics.map((label) => (
                                <div key={label} className="preview-metric">
                                    <span className="preview-metric-label">{label}</span>
                                    <span className="preview-skeleton preview-skeleton--wide" />
                                    <span className="preview-skeleton preview-skeleton--short" />
                                </div>
                            ))}
                        </div>

                        {body === "list" ? (
                            <div className="preview-list">
                                {range(3).map((i) => (
                                    <div key={i} className="preview-list-row"><span /><span /></div>
                                ))}
                            </div>
                        ) : (
                            <div className="preview-chart">
                                {range(9).map((i) => <span key={i} className="preview-bar" />)}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}