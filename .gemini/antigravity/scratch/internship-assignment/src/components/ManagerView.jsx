// ManagerView.jsx
// Shows one horizontal row per developer with all 5 metrics in columns.
// Each metric cell shows: colored dot (8px) + value + unit.
// Dot color computed using per-metric thresholds (not from interpretation functions).

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { developers } from '../data/mockData';
import {
    getLeadTimeForChanges, getCycleTime, getBugRate,
    getDeploymentFrequency, getPRThroughput
} from '../utils/metricCalculations';

const MONTH = '2025-04';

// --- Per-metric threshold logic → returns status string ---

function leadTimeStatus(v) {
    if (v === null) return 'neutral';
    if (v < 24) return 'good';
    if (v <= 48) return 'moderate';
    return 'poor';
}
function cycleTimeStatus(v) {
    if (v === null) return 'neutral';
    if (v < 48) return 'good';
    if (v <= 96) return 'moderate';
    return 'poor';
}
function bugRateStatus(v) {
    if (v === null) return 'neutral';
    if (v < 0.1) return 'good';
    if (v <= 0.25) return 'moderate';
    return 'poor';
}
function deployFreqStatus(v) {
    if (v === null) return 'neutral';
    if (v >= 8) return 'good';
    if (v >= 4) return 'moderate';
    return 'poor';
}
function prThroughputStatus(v) {
    if (v === null) return 'neutral';
    if (v >= 8) return 'good';
    if (v >= 3) return 'moderate';
    return 'poor';
}

// Status → dot color
const DOT_COLORS = {
    good: '#3D9970',
    moderate: '#E8A838',
    poor: '#C0392B',
    neutral: '#CCCCCC',
};

// A single metric cell: dot + formatted value
function MetricCell({ value, status, unit }) {
    const color = DOT_COLORS[status] || '#CCCCCC';
    const display = value !== null ? `${value}${unit ? ' ' + unit : ''}` : '—';
    return (
        <td className="mgr-td">
            <span className="mgr-dot" style={{ backgroundColor: color }} />
            <span className="mgr-td-text">{display}</span>
        </td>
    );
}

function ManagerView() {
    const navigate = useNavigate();

    // Build one data row per developer
    const rows = developers.map(dev => {
        const id = dev.developer_id;
        const lt = getLeadTimeForChanges(id, MONTH);
        const ct = getCycleTime(id, MONTH);
        const br = getBugRate(id, MONTH);
        const df = getDeploymentFrequency(id, MONTH);
        const prt = getPRThroughput(id, MONTH);

        return {
            dev,
            lt, ltSt: leadTimeStatus(lt),
            ct, ctSt: cycleTimeStatus(ct),
            br, brSt: bugRateStatus(br),
            df, dfSt: deployFreqStatus(df),
            prt, prtSt: prThroughputStatus(prt),
        };
    });

    return (
        <div className="mgr-wrapper">
            <h2 className="mgr-title">Manager Dashboard — April 2025</h2>

            {/* Summary bar */}
            <p className="mgr-summary-bar">
                3 developers &middot; April 2025 &middot; Platform &amp; Mobile Teams
            </p>

            {/* Table */}
            <div className="mgr-table-scroll">
                <table className="mgr-table">
                    <thead>
                        <tr>
                            <th>Developer</th>
                            <th>Role</th>
                            <th>Lead Time</th>
                            <th>Cycle Time</th>
                            <th>Bug Rate</th>
                            <th>Deploy Freq</th>
                            <th>PR Throughput</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(r => (
                            <tr key={r.dev.developer_id} className="mgr-row">
                                <td className="mgr-name">
                                    <span
                                      onClick={() => navigate('/', { state: { developerId: r.dev.developer_id } })}
                                      style={{
                                        cursor: 'pointer',
                                        color: '#2C5F8A',
                                        fontWeight: '600',
                                        textDecoration: 'none',
                                      }}
                                      onMouseEnter={e => e.target.style.textDecoration = 'underline'}
                                      onMouseLeave={e => e.target.style.textDecoration = 'none'}
                                    >
                                      {r.dev.name}
                                    </span>
                                </td>
                                <td className="mgr-role">{r.dev.role}</td>
                                <MetricCell value={r.lt} status={r.ltSt} unit="hrs" />
                                <MetricCell value={r.ct} status={r.ctSt} unit="hrs" />
                                <MetricCell value={r.br} status={r.brSt} unit="" />
                                <MetricCell value={r.df} status={r.dfSt} unit="deploys" />
                                <MetricCell value={r.prt} status={r.prtSt} unit="PRs" />
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Legend */}
            <div className="mgr-legend">
                <span className="mgr-legend-item">
                    <span className="mgr-dot" style={{ backgroundColor: '#3D9970' }} /> On Track
                </span>
                <span className="mgr-legend-item">
                    <span className="mgr-dot" style={{ backgroundColor: '#E8A838' }} /> Needs Attention
                </span>
                <span className="mgr-legend-item">
                    <span className="mgr-dot" style={{ backgroundColor: '#C0392B' }} /> At Risk
                </span>
            </div>
        </div>
    );
}

export default ManagerView;
