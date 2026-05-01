// MetricDetailPage.jsx
// Route wrapper for MetricDetail. Automatically shows AI analysis for all 5 metrics.
// Reads route state (title, unit, interpretation, data) from ICDashboard navigation.
// Passes metric-specific data to MetricAI which auto-fetches on mount.

import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MetricDetail from '../components/MetricDetail';
import MetricAI from '../components/MetricAI';
import {
    getLeadTimeForChanges, getCycleTime, getBugRate,
    getDeploymentFrequency, getPRThroughput
} from '../utils/metricCalculations';
import { jiraIssues } from '../data/mockData';


const MONTHS = ['2025-02', '2025-03', '2025-04'];
const MONTH_LABELS = {
    '2025-02': 'Feb 2025',
    '2025-03': 'Mar 2025',
    '2025-04': 'Apr 2025',
};
const MONTH_LONG = {
    '2025-02': 'February 2025',
    '2025-03': 'March 2025',
    '2025-04': 'April 2025',
};

// Returns the metric value for a given metricKey + month
function getValueForMetric(metricKey, month, developerId) {
    switch (metricKey) {
        case 'lead-time': return getLeadTimeForChanges(developerId, month);
        case 'cycle-time': return getCycleTime(developerId, month);
        case 'bug-rate': return getBugRate(developerId, month);
        case 'deployment-frequency': return getDeploymentFrequency(developerId, month);
        case 'pr-throughput': return getPRThroughput(developerId, month);
        default: return null;
    }
}

// Builds the 3-month trend array for MetricAI prompt
function buildTrend(metricKey, developerId) {
    return MONTHS.map(m => ({
        month: MONTH_LABELS[m],
        value: getValueForMetric(metricKey, m, developerId),
    }));
}

// Extra data only needed for bug-rate metric
function getBugRateExtra(month, developerId) {
    const issues = jiraIssues.filter(
        i => i.developer_id === developerId && i.month === month && i.done_at
    );
    return {
        totalIssues: issues.length,
        bugsCount: issues.filter(i => i.is_bug).length,
    };
}

function MetricDetailPage() {
    const { state } = useLocation();
    const { metricName } = useParams();
    const navigate = useNavigate();

    // If the page is visited directly without route state, redirect home
    if (!state) {
        navigate('/');
        return null;
    }

    // Current month comes from the last entry in trend data passed via state
    const selectedMonth = state.data?.[state.data.length - 1]?.month || '2025-04';
    const developerId = state.developerId || 'dev_001';
    const developerName = state.developerName || 'Arjun Mehta';

    const currentValue = getValueForMetric(metricName, selectedMonth, developerId);
    const trendData = buildTrend(metricName, developerId);
    const extraData = metricName === 'bug-rate' ? getBugRateExtra(selectedMonth, developerId) : undefined;

    return (
        <div className="page-container">
            {/* Existing metric detail: back button, title, chart, cause/next-step */}
            <MetricDetail
                title={state.title}
                data={state.data}
                interpretation={state.interpretation}
                unit={state.unit}
                onBack={() => navigate('/')}
            />

            {/* AI analysis — auto-loads for ALL 5 metrics */}
            <MetricAI
                metricKey={metricName}
                value={currentValue}
                trendData={trendData}
                devName={developerName}
                currentMonth={MONTH_LONG[selectedMonth] || selectedMonth}
                extraData={extraData}
            />
        </div>
    );
}

export default MetricDetailPage;
