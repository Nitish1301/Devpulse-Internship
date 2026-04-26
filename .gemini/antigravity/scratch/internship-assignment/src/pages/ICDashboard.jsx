// ICDashboard.jsx
// Main page for an Individual Contributor developer.
// Shows developer profile, a month selector, and 5 metric cards.
// Clicking a card navigates to the MetricDetail page.

import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { developers } from '../data/mockData';
import {
    getLeadTimeForChanges, getCycleTime, getBugRate,
    getDeploymentFrequency, getPRThroughput
} from '../utils/metricCalculations';
import {
    interpretLeadTime, interpretCycleTime, interpretBugRate,
    interpretDeploymentFrequency, interpretPRThroughput
} from '../utils/interpretations';
import DeveloperHeader from '../components/DeveloperHeader';
import MetricCard from '../components/MetricCard';

// Fixed developer for this MVP default
const MONTHS = ['2025-02', '2025-03', '2025-04'];

// Human-readable month labels for the dropdown
const MONTH_LABELS = {
    '2025-02': 'February 2025',
    '2025-03': 'March 2025',
    '2025-04': 'April 2025'
};

function ICDashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Read passed developer ID from Manager Dashboard navigation, fallback to default
    const DEVELOPER_ID = location.state?.developerId || 'dev_001';

    // Find the developer object from mock data
    const developer = developers.find(d => d.developer_id === DEVELOPER_ID);

    // Month selector state — default to most recent month
    const [selectedMonth, setSelectedMonth] = useState('2025-04');

    // Compute all 5 metrics for selected month (memoized to avoid recalculation on every render)
    const metrics = useMemo(() => {
        const lt = getLeadTimeForChanges(DEVELOPER_ID, selectedMonth);
        const ct = getCycleTime(DEVELOPER_ID, selectedMonth);
        const br = getBugRate(DEVELOPER_ID, selectedMonth);
        const df = getDeploymentFrequency(DEVELOPER_ID, selectedMonth);
        const prt = getPRThroughput(DEVELOPER_ID, selectedMonth);

        return [
            {
                key: 'lead-time',
                title: 'Lead Time for Changes',
                value: lt,
                unit: 'hrs',
                interpretation: interpretLeadTime(lt)
            },
            {
                key: 'cycle-time',
                title: 'Cycle Time',
                value: ct,
                unit: 'hrs',
                interpretation: interpretCycleTime(ct)
            },
            {
                key: 'bug-rate',
                title: 'Bug Rate',
                value: br,
                unit: '',
                interpretation: interpretBugRate(br)
            },
            {
                key: 'deployment-frequency',
                title: 'Deployment Frequency',
                value: df,
                unit: 'deploys',
                interpretation: interpretDeploymentFrequency(df)
            },
            {
                key: 'pr-throughput',
                title: 'PR Throughput',
                value: prt,
                unit: 'PRs',
                interpretation: interpretPRThroughput(prt)
            }
        ];
    }, [selectedMonth, DEVELOPER_ID]);

    // Build 3-month trend data for a given metric key (for the detail page)
    function buildTrendData(metricKey) {
        return MONTHS.map(month => {
            let value = null;
            if (metricKey === 'lead-time') value = getLeadTimeForChanges(DEVELOPER_ID, month);
            else if (metricKey === 'cycle-time') value = getCycleTime(DEVELOPER_ID, month);
            else if (metricKey === 'bug-rate') value = getBugRate(DEVELOPER_ID, month);
            else if (metricKey === 'deployment-frequency') value = getDeploymentFrequency(DEVELOPER_ID, month);
            else if (metricKey === 'pr-throughput') value = getPRThroughput(DEVELOPER_ID, month);
            return { month, value };
        });
    }

    // Navigate to the metric detail page, passing all needed data via route state
    function handleCardClick(metric) {
        navigate(`/metric/${metric.key}`, {
            state: {
                title: metric.title,
                unit: metric.unit,
                interpretation: metric.interpretation,
                data: buildTrendData(metric.key),
                developerId: developer?.developer_id || DEVELOPER_ID,
                developerName: developer?.name || 'Arjun Mehta'
            }
        });
    }

    return (
        <div className="page-container">
            {/* Developer name + role block */}
            <DeveloperHeader developer={developer} />

            {/* Month selector */}
            <div className="month-selector">
                <label htmlFor="month-select" className="month-label">Showing data for</label>
                <select
                    id="month-select"
                    className="month-select"
                    value={selectedMonth}
                    onChange={e => setSelectedMonth(e.target.value)}
                >
                    {MONTHS.map(m => (
                        <option key={m} value={m}>{MONTH_LABELS[m]}</option>
                    ))}
                </select>
            </div>

            {/* 5 Metric cards in a 2-column grid */}
            <div className="metrics-grid">
                {metrics.map(metric => (
                    <MetricCard
                        key={metric.key}
                        title={metric.title}
                        value={metric.value}
                        unit={metric.unit}
                        interpretation={metric.interpretation}
                        onClick={() => handleCardClick(metric)}
                        style={metric.key === 'pr-throughput' ? { gridColumn: '1 / -1', minHeight: '140px' } : {}}
                    />
                ))}
            </div>
        </div>
    );
}

export default ICDashboard;
