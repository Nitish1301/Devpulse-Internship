import { jiraIssues, pullRequests, deployments } from '../data/mockData';

// 1. LEAD TIME FOR CHANGES (hours)

export function getLeadTimeForChanges(developerId, month) {
    const devPRs = pullRequests.filter(
        pr => pr.developer_id === developerId && pr.month === month && pr.merged_at !== null
    );
    const devDeps = deployments.filter(
        d => d.developer_id === developerId && d.month === month && d.status === "success"
    );

    if (devPRs.length === 0 || devDeps.length === 0) return null;

    const times = devPRs.map(pr => {
        const opened = new Date(pr.opened_at);
   
        const dep = devDeps.find(d => new Date(d.deployed_at) > new Date(pr.merged_at));
        if (!dep) return null;
        return (new Date(dep.deployed_at) - opened) / (1000 * 60 * 60);
    }).filter(t => t !== null);

    if (!times.length) return null;
    return parseFloat((times.reduce((a, b) => a + b, 0) / times.length).toFixed(1));
}

// 2. CYCLE TIME (hours)

export function getCycleTime(developerId, month) {
    const issues = jiraIssues.filter(
        i => i.developer_id === developerId && i.month === month && i.done_at
    );

    if (issues.length === 0) return null;

    const times = issues.map(
        i => (new Date(i.done_at) - new Date(i.in_progress_at)) / (1000 * 60 * 60)
    );
    return parseFloat((times.reduce((a, b) => a + b, 0) / times.length).toFixed(1));
}

// 3. BUG RATE

export function getBugRate(developerId, month) {
    const issues = jiraIssues.filter(
        i => i.developer_id === developerId && i.month === month && i.done_at
    );

    if (issues.length === 0) return null;

    const bugs = issues.filter(i => i.is_bug === true).length;
    return parseFloat((bugs / issues.length).toFixed(2));
}

// 4. DEPLOYMENT FREQUENCY

export function getDeploymentFrequency(developerId, month) {
    return deployments.filter(
        d => d.developer_id === developerId && d.month === month && d.status === "success"
    ).length;
}

// 5. PR THROUGHPUT

export function getPRThroughput(developerId, month) {
    return pullRequests.filter(
        pr => pr.developer_id === developerId && pr.month === month && pr.merged_at !== null
    ).length;
}
