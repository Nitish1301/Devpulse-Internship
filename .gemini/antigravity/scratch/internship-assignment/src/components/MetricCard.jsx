// MetricCard.jsx
// Reusable card that displays a single metric: title, computed value, unit,
// one-line interpretation cause, and a "View Details" click handler.

import React from 'react';

// Maps interpretation status to a colored indicator dot
const STATUS_COLOR = {
    good: '#3D9970',
    moderate: '#E8A838',
    poor: '#C0392B',
    neutral: '#9B9B9B'
};

function MetricCard({ title, value, unit, interpretation, onClick, style }) {
    const dotColor = STATUS_COLOR[interpretation?.status] || '#9B9B9B';

    return (
        <div className="metric-card" onClick={onClick} role="button" tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onClick()} style={style}>
            {/* Status dot + title row */}
            <div className="metric-card-header">
                <span className="status-dot" style={{ backgroundColor: dotColor }} />
                <span className="metric-title">{title}</span>
            </div>

            {/* Main value */}
            <div className="metric-value">
                {value !== null ? value : '—'}
                <span className="metric-unit">{unit}</span>
            </div>

            {/* One-line interpretation cause */}
            <p className="metric-cause">{interpretation?.cause || 'No data available.'}</p>

            {/* Navigate hint */}
            <span className="metric-link">View Details &rarr;</span>
        </div>
    );
}

export default MetricCard;
