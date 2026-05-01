// BugRateAI.jsx
// Renders an "AI Analysis" section on the Bug Rate detail page.
// Calls the Anthropic Claude API with bug rate context and displays a structured response.
// Props:
//   bugRate    — current month bug rate (e.g. 0.4)
//   trendData  — array of { month: "2025-02", value: 0.33 } for last 3 months
//   totalIssues — total issues completed this month
//   bugsCount   — number of bug issues this month
//   devName     — developer name string
//   currentMonth — human readable month e.g. "April 2025"

import React, { useState } from 'react';

// Severity badge colors
const SEVERITY_STYLES = {
    high: { background: '#FEE2E2', color: '#C0392B' },
    medium: { background: '#FEF3C7', color: '#92400E' },
    low: { background: '#D1FAE5', color: '#065F46' },
};

function BugRateAI({ bugRate, trendData, totalIssues, bugsCount, devName, currentMonth }) {
    const [aiResult, setAiResult] = useState(null);  // parsed API response
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasLoaded, setHasLoaded] = useState(false);

    // Format trend for prompt string: "Feb 2025: 0.33, Mar 2025: 0.25, Apr 2025: 0.4"
    const trendString = trendData
        .map(d => `${d.month}: ${d.value !== null ? d.value : 'N/A'}`)
        .join(', ');

    async function fetchAISuggestion() {
        setLoading(true);
        setError(null);

        const prompt = `You are a developer productivity coach. A software engineer named ${devName} has a Bug Rate of ${bugRate} in ${currentMonth}. This means ${bugsCount} out of ${totalIssues} completed issues were bugs. Their trend over last 3 months is: ${trendString}.

Analyze this data and respond in this exact JSON format with no extra text:
{
  "summary": "One sentence summary of what the bug rate tells us about this developer",
  "rootCauses": ["cause 1", "cause 2", "cause 3"],
  "actionItems": ["specific action 1", "specific action 2", "specific action 3"],
  "severity": "low or medium or high",
  "encouragement": "One short encouraging sentence for the developer"
}`;

        try {
            const apiKey = process.env.REACT_APP_GEMINI_API_KEY || '';
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemma-3-4b-it:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                }),
            });

            if (!response.ok) {
                const errBody = await response.text();
                throw new Error(`API error ${response.status}: ${errBody}`);
            }

            const data = await response.json();
            // Extract text content from Gemini response structure
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

            // Strip markdown code fences if present
            const jsonStr = rawText.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(jsonStr);
            setAiResult(parsed);
            setHasLoaded(true);
        } catch (err) {
            console.error('AI analysis error:', err);
            setError('Unable to load AI analysis. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const btnLabel = hasLoaded ? 'Refresh Analysis' : 'Get AI Suggestion';

    return (
        <div className="ai-section">
            {/* Section header */}
            <div className="ai-section-header">
                <span className="ai-section-title">AI Analysis</span>
            </div>

            {/* Trigger button */}
            <button
                className="ai-btn"
                onClick={fetchAISuggestion}
                disabled={loading}
            >
                {loading ? (
                    <span className="ai-spinner-row">
                        <span className="ai-spinner" />
                        Analyzing...
                    </span>
                ) : btnLabel}
            </button>

            {/* Error state */}
            {error && (
                <p className="ai-error">{error}</p>
            )}

            {/* Result card */}
            {aiResult && !loading && (
                <div className="ai-result-card">
                    {/* Top label row */}
                    <div className="ai-card-top">
                        <span className="ai-label">AI Analysis</span>
                    </div>

                    {/* Summary */}
                    <p className="ai-summary">{aiResult.summary}</p>

                    {/* Severity badge */}
                    <div className="ai-severity-row">
                        <span className="ai-field-label">Severity</span>
                        <span
                            className="ai-severity-pill"
                            style={SEVERITY_STYLES[aiResult.severity] || SEVERITY_STYLES.medium}
                        >
                            {aiResult.severity?.charAt(0).toUpperCase() + aiResult.severity?.slice(1)}
                        </span>
                    </div>

                    {/* Root Causes */}
                    <div className="ai-block">
                        <span className="ai-field-label">Likely Root Causes</span>
                        <ul className="ai-cause-list">
                            {aiResult.rootCauses?.map((c, i) => (
                                <li key={i} className="ai-cause-item">
                                    <span className="ai-dash">–</span> {c}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Action Items */}
                    <div className="ai-block">
                        <span className="ai-field-label">Recommended Actions</span>
                        <ul className="ai-action-list">
                            {aiResult.actionItems?.map((a, i) => (
                                <li key={i} className="ai-action-item">
                                    <span className="ai-arrow">→</span> {a}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Encouragement */}
                    <p className="ai-encouragement">"{aiResult.encouragement}"</p>
                </div>
            )}
        </div>
    );
}

export default BugRateAI;
