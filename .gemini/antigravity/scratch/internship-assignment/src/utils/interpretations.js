export function interpretLeadTime(hours) {
    if (hours === null) {
        return {
            status: "neutral",
            cause: "Not enough data to evaluate lead time.",
            nextStep: "Ensure PRs are being merged and deployed in the same month."
        };
    }
    if (hours > 72) {
        return {
            status: "poor",
            cause: "PRs are sitting too long before deployment. Likely blocked in review or CI is slow.",
            nextStep: "Break PRs into smaller pieces. Follow up on stuck reviews."
        };
    }
    if (hours > 48) {
        return {
            status: "moderate",
            cause: "Lead time is above average. Review or deploy pipeline may have delays.",
            nextStep: "Check if reviewers are responding within 24 hours. Look at CI build times."
        };
    }
    return {
        status: "good",
        cause: "Lead time looks healthy. PRs are moving to production efficiently.",
        nextStep: "Keep it up. Consider documenting your PR process for the team."
    };
}

// Interprets cycle time (in hours) — time from starting an issue to completing it
export function interpretCycleTime(hours) {
    if (hours === null) {
        return {
            status: "neutral",
            cause: "Not enough data to evaluate cycle time.",
            nextStep: "Log issue progress in Jira consistently."
        };
    }
    if (hours > 96) {
        return {
            status: "poor",
            cause: "Issues are taking too long. Tasks may be too large or there are blockers.",
            nextStep: "Break issues into smaller tasks. Flag blockers early in standups."
        };
    }
    if (hours > 48) {
        return {
            status: "moderate",
            cause: "Cycle time is moderate. Some tasks may have unclear scope.",
            nextStep: "Clarify acceptance criteria before starting. Aim for 1-3 day issues."
        };
    }
    return {
        status: "good",
        cause: "Cycle time is strong. Issues are being completed efficiently.",
        nextStep: "Good rhythm. Help teammates if they are stuck."
    };
}

// Interprets bug rate (0.0 to 1.0) — proportion of issues that are bugs
export function interpretBugRate(rate) {
    if (rate === null) {
        return {
            status: "neutral",
            cause: "Not enough data to evaluate bug rate.",
            nextStep: "Complete and close issues in Jira properly."
        };
    }
    if (rate > 0.3) {
        return {
            status: "poor",
            cause: "High bug rate. Issues may be closed without enough testing.",
            nextStep: "Add a personal checklist before marking done. Write at least one test per feature."
        };
    }
    if (rate > 0.15) {
        return {
            status: "moderate",
            cause: "Moderate bug rate. Some escaped bugs reaching production.",
            nextStep: "Review your last 3 bugs. Find the common pattern and fix it upstream."
        };
    }
    return {
        status: "good",
        cause: "Low bug rate. Code quality looks good this month.",
        nextStep: "Share your testing approach with the team."
    };
}

// Interprets deployment frequency (integer count) — number of successful deploys
export function interpretDeploymentFrequency(count) {
    if (count === 0) {
        return {
            status: "poor",
            cause: "No successful deployments this month.",
            nextStep: "Check if deployments are failing or if work is stuck in review."
        };
    }
    if (count < 4) {
        return {
            status: "moderate",
            cause: "Low deployment frequency. Shipping is slower than ideal.",
            nextStep: "Aim to ship something small every week. Smaller PRs help."
        };
    }
    if (count >= 8) {
        return {
            status: "good",
            cause: "High deployment frequency. Strong delivery cadence.",
            nextStep: "Maintain this. Ensure each deploy has proper monitoring."
        };
    }
    return {
        status: "good",
        cause: "Moderate deployment frequency. Reasonable shipping pace.",
        nextStep: "Try to increase by merging and deploying smaller units of work."
    };
}

// Interprets PR throughput (integer count) — number of merged PRs
export function interpretPRThroughput(count) {
    if (count < 3) {
        return {
            status: "moderate",
            cause: "Low PR output. PRs may be too large or stuck in review.",
            nextStep: "Split work into smaller PRs. Aim for PRs reviewable in under 30 minutes."
        };
    }
    if (count >= 8) {
        return {
            status: "good",
            cause: "High PR throughput. Strong contribution this month.",
            nextStep: "Good output. Make sure quality is not being sacrificed for speed."
        };
    }
    return {
        status: "good",
        cause: "Moderate PR throughput.",
        nextStep: "Consistent output. Keep PRs focused and well-described."
    };
}
