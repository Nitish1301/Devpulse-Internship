// MetricDetail.jsx
// Expanded view showing a bar chart trend (last 3 months), cause, and next steps
// for a single metric. Receives all data as props via React Router state.

import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

// Always use steel blue for chart bars regardless of metric status
const BAR_COLOR = '#2C5F8A';

// Custom tooltip for the bar chart
function CustomTooltip({ active, payload, label, unit }) {
    if (active && payload && payload.length) {
        return (
            <div className="chart-tooltip">
                <p className="tooltip-label">{label}</p>
                <p className="tooltip-value">{payload[0].value} {unit}</p>
            </div>
        );
    }
    return null;
}

function MetricDetail({ title, data, interpretation, unit, onBack }) {
    // data = [{ month: "2025-02", value: 45.2 }, ...]
    const barColor = BAR_COLOR;

    // Format month label for chart axis (e.g. "2025-04" → "Apr 2025")
    const formatMonth = (month) => {
        if (!month) return '';
        const [year, m] = month.split('-');
        const date = new Date(year, parseInt(m) - 1, 1);
        return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    };

    const chartData = data.map(d => ({
        month: formatMonth(d.month),
        value: d.value !== null ? d.value : 0
    }));

    return (
        <div className="detail-page">
            {/* Back navigation */}
            <button className="back-btn" onClick={onBack}>
                &larr; Back to Dashboard
            </button>

            <h2 className="detail-title">{title}</h2>
            <p className="detail-unit">Measured in: <strong>{unit}</strong></p>

            {/* Bar chart: last 3 months trend */}
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E4" />
                        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B6B6B' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#6B6B6B' }} />
                        <Tooltip content={<CustomTooltip unit={unit} />} />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {chartData.map((entry, idx) => (
                                <Cell key={idx} fill={barColor} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

export default MetricDetail;
