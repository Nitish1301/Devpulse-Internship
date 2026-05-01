// MetricAI.jsx
import React, { useEffect, useState } from 'react';

function MetricAI({ metricKey, value, trendData, devName, currentMonth, extraData }) {
    const [aiResult, setAiResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAnalysis();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [metricKey, value]);

    async function fetchAnalysis() {
        setLoading(true);
        setError(null);
        setAiResult(null);

        const trendStr = trendData
            .map(d => `${d.month}: ${d.value !== null ? d.value : 'N/A'}`)
            .join(' → ');

        let prompt = '';
        if (metricKey === 'cycle-time') {
            prompt = `You are a developer productivity coach. A software engineer named ${devName} has a Cycle Time of ${value} hours in ${currentMonth}. Cycle Time measures how long it takes to complete a task from start to done. Their trend over last 3 months: ${trendStr}.\n\nRespond ONLY in this JSON format with no extra text or markdown:\n{\n  "summary": "One sentence about what this cycle time means for this developer",\n  "rootCauses": ["cause 1", "cause 2", "cause 3"],\n  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],\n  "severity": "low or medium or high",\n  "encouragement": "One short encouraging sentence"\n}`;
        } else if (metricKey === 'bug-rate') {
            const bugsCount = extraData?.bugsCount || 0;
            const totalIssues = extraData?.totalIssues || 0;
            prompt = `You are a developer productivity coach. A software engineer named ${devName} has a Bug Rate of ${value} in ${currentMonth}. This means ${bugsCount} out of ${totalIssues} completed issues were bugs. Their trend over last 3 months: ${trendStr}.\n\nRespond ONLY in this JSON format with no extra text or markdown:\n{\n  "summary": "One sentence about what this bug rate means",\n  "rootCauses": ["cause 1", "cause 2", "cause 3"],\n  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],\n  "severity": "low or medium or high",\n  "encouragement": "One short encouraging sentence"\n}`;
        } else if (metricKey === 'deployment-frequency') {
            prompt = `You are a developer productivity coach. A software engineer named ${devName} had ${value} successful deployments in ${currentMonth}. Their deployment trend over last 3 months: ${trendStr}.\n\nRespond ONLY in this JSON format with no extra text or markdown:\n{\n  "summary": "One sentence about what this deployment frequency means",\n  "rootCauses": ["cause 1", "cause 2", "cause 3"],\n  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],\n  "severity": "low or medium or high",\n  "encouragement": "One short encouraging sentence"\n}`;
        } else if (metricKey === 'pr-throughput') {
            prompt = `You are a developer productivity coach. A software engineer named ${devName} merged ${value} pull requests in ${currentMonth}. Their PR throughput trend over last 3 months: ${trendStr}.\n\nRespond ONLY in this JSON format with no extra text or markdown:\n{\n  "summary": "One sentence about what this PR throughput means",\n  "rootCauses": ["cause 1", "cause 2", "cause 3"],\n  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],\n  "severity": "low or medium or high",\n  "encouragement": "One short encouraging sentence"\n}`;
        } else {
            prompt = `You are a developer productivity coach. A software engineer named ${devName} has a Lead Time of ${value} hours in ${currentMonth}. Their trend over last 3 months: ${trendStr}.\n\nRespond ONLY in this JSON format with no extra text or markdown:\n{\n  "summary": "One sentence about what this lead time means",\n  "rootCauses": ["cause 1", "cause 2", "cause 3"],\n  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],\n  "severity": "low or medium or high",\n  "encouragement": "One short encouraging sentence"\n}`;
        }

        try {
            console.log("Calling AI API for:", metricKey);
            const apiKey = process.env.REACT_APP_GEMINI_API_KEY || '';
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemma-3-4b-it:generateContent?key=${apiKey}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: prompt }]
                        }
                    ]
                })
            });

            console.log("API Response status:", response.status);

            if (!response.ok) {
                const errBody = await response.text();
                throw new Error(`Gemini API ${response.status}: ${errBody}`);
            }

            const data = await response.json();
            console.log("API Response data:", data);

            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const cleanText = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

            try {
                const parsed = JSON.parse(cleanText);
                console.log("Parsed analysis:", parsed);
                setAiResult(parsed);
            } catch (err) {
                console.error("Parse error:", err, "Raw text:", rawText);
                setError('Unable to load AI analysis. Please try again.');
            }
        } catch (err) {
            console.error('MetricAI error:', err);
            setError('Unable to load AI analysis. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const containerStyle = {
        background: '#FAFAF8',
        border: '1px solid #E4E4E4',
        borderRadius: '8px',
        padding: '24px',
        marginTop: '24px'
    };

    const topRowStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
    };

    const labelStyle = {
        fontSize: '11px',
        color: '#9CA3AF',
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
        fontWeight: '600'
    };

    const refreshBtnStyle = {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        color: '#9CA3AF'
    };

    const loadingStyle = {
        color: '#6B7280',
        fontSize: '14px',
        animation: 'pulse 1.5s infinite',
        opacity: 0.7
    };

    const summaryStyle = {
        fontSize: '14px',
        color: '#374151',
        lineHeight: '1.6',
        marginBottom: '16px'
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
        marginBottom: '16px'
    };

    const cardStyle = {
        background: 'white',
        border: '1px solid #E8E8E8',
        borderRadius: '8px',
        padding: '16px'
    };

    const cardTitleStyle = {
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: '12px',
        color: '#4B5563'
    };

    const ulStyle = {
        listStyle: 'none',
        padding: 0,
        margin: 0
    };

    const liLeftStyle = {
        fontSize: '13px',
        marginBottom: '8px',
        display: 'flex',
        alignItems: 'flex-start',
        color: '#374151'
    };

    const redDotStyle = {
        color: '#C0392B',
        marginRight: '8px',
        fontSize: '18px',
        lineHeight: '1'
    };

    const blueArrowStyle = {
        color: '#2C5F8A',
        marginRight: '8px',
        fontSize: '14px',
        lineHeight: '1.2'
    };

    const badgeStyle = (severity) => {
        const base = {
            fontSize: '12px',
            padding: '4px 10px',
            borderRadius: '20px',
            fontWeight: '500',
            marginLeft: 'auto'
        };
        if (severity === 'high') return { ...base, background: '#FEE2E2', color: '#C0392B' };
        if (severity === 'medium') return { ...base, background: '#FEF3C7', color: '#92400E' };
        return { ...base, background: '#D1FAE5', color: '#065F46' };
    };

    const encouragementBoxStyle = {
        background: '#F0F4FF',
        borderRadius: '6px',
        padding: '12px 16px',
        fontStyle: 'italic',
        color: '#4B5563',
        fontSize: '13px',
        display: 'flex',
        alignItems: 'center'
    };

    const errorStyle = {
        color: '#C0392B',
        fontSize: '13px'
    };

    return (
        <div style={containerStyle}>
            <div style={topRowStyle}>
                <span style={labelStyle}>✦ AI ANALYSIS</span>
                {!loading && (
                    <button style={refreshBtnStyle} onClick={fetchAnalysis} title="Refresh analysis">
                        &#8635;
                    </button>
                )}
            </div>

            {loading && (
                <div style={loadingStyle}>Analyzing your metrics...</div>
            )}

            {error && !loading && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
                    <p style={errorStyle}>{error}</p>
                    <button style={{...refreshBtnStyle, color: '#C0392B', textDecoration: 'underline'}} onClick={fetchAnalysis}>
                        &#8635;
                    </button>
                </div>
            )}

            {aiResult && !loading && !error && (
                <div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <p style={{...summaryStyle, margin: 0, flex: 1}}>{aiResult.summary}</p>
                        <span style={badgeStyle(aiResult.severity)}>
                            {aiResult.severity === 'high' ? 'High Risk' : aiResult.severity === 'medium' ? 'Needs Attention' : 'On Track'}
                        </span>
                    </div>

                    <div style={gridStyle}>
                        <div style={cardStyle}>
                            <div style={cardTitleStyle}>WHAT IS WRONG</div>
                            <ul style={ulStyle}>
                                {aiResult.rootCauses?.map((item, i) => (
                                    <li key={i} style={liLeftStyle}>
                                        <span style={redDotStyle}>•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div style={cardStyle}>
                            <div style={cardTitleStyle}>HOW TO IMPROVE</div>
                            <ul style={ulStyle}>
                                {aiResult.actionItems?.map((item, i) => (
                                    <li key={i} style={liLeftStyle}>
                                        <span style={blueArrowStyle}>→</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div style={encouragementBoxStyle}>
                        <span style={{ marginRight: '8px' }}>👋</span>
                        <span>{aiResult.encouragement}</span>
                    </div>
                </div>
            )}
            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
        </div>
    );
}

export default MetricAI;
