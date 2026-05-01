// mockData.js
// Simulates 4 database tables for the Developer Productivity MVP.


// Table 1: Dim_Developers — developer profile information
export const developers = [
    { developer_id: "dev_001", name: "Arjun Mehta", role: "Software Engineer", team: "Platform" },
    { developer_id: "dev_002", name: "Priya Sharma", role: "Senior Engineer", team: "Platform" },
    { developer_id: "dev_003", name: "Rohan Verma", role: "Software Engineer", team: "Mobile" }
];

// Table 2: Fact_Jira_Issues — tracks issue lifecycle from in-progress to done
export const jiraIssues = [
    // April 2025
    { issue_id: "ISS-001", developer_id: "dev_001", in_progress_at: "2025-04-01T09:00:00", done_at: "2025-04-03T17:00:00", is_bug: false, month: "2025-04" },
    { issue_id: "ISS-002", developer_id: "dev_001", in_progress_at: "2025-04-04T10:00:00", done_at: "2025-04-07T16:00:00", is_bug: true, month: "2025-04" },
    { issue_id: "ISS-003", developer_id: "dev_001", in_progress_at: "2025-04-08T09:00:00", done_at: "2025-04-09T12:00:00", is_bug: false, month: "2025-04" },
    { issue_id: "ISS-009", developer_id: "dev_001", in_progress_at: "2025-04-14T09:00:00", done_at: "2025-04-16T17:00:00", is_bug: true, month: "2025-04" },
    { issue_id: "ISS-010", developer_id: "dev_001", in_progress_at: "2025-04-20T10:00:00", done_at: "2025-04-25T18:00:00", is_bug: false, month: "2025-04" },

    // March 2025
    { issue_id: "ISS-004", developer_id: "dev_001", in_progress_at: "2025-03-03T09:00:00", done_at: "2025-03-06T18:00:00", is_bug: false, month: "2025-03" },
    { issue_id: "ISS-005", developer_id: "dev_001", in_progress_at: "2025-03-10T11:00:00", done_at: "2025-03-15T17:00:00", is_bug: true, month: "2025-03" },
    { issue_id: "ISS-011", developer_id: "dev_001", in_progress_at: "2025-03-18T09:00:00", done_at: "2025-03-21T15:00:00", is_bug: false, month: "2025-03" },
    { issue_id: "ISS-012", developer_id: "dev_001", in_progress_at: "2025-03-24T10:00:00", done_at: "2025-03-27T17:00:00", is_bug: false, month: "2025-03" },

    // February 2025
    { issue_id: "ISS-006", developer_id: "dev_001", in_progress_at: "2025-02-05T09:00:00", done_at: "2025-02-08T15:00:00", is_bug: false, month: "2025-02" },
    { issue_id: "ISS-007", developer_id: "dev_001", in_progress_at: "2025-02-12T10:00:00", done_at: "2025-02-14T17:00:00", is_bug: false, month: "2025-02" },
    { issue_id: "ISS-008", developer_id: "dev_001", in_progress_at: "2025-02-18T09:00:00", done_at: "2025-02-22T16:00:00", is_bug: true, month: "2025-02" },
    { issue_id: "ISS-009", developer_id: "dev_002", in_progress_at: "2025-04-02T09:00:00", done_at: "2025-04-04T17:00:00", is_bug: false, month: "2025-04" },
    { issue_id: "ISS-010", developer_id: "dev_002", in_progress_at: "2025-04-07T10:00:00", done_at: "2025-04-09T15:00:00", is_bug: false, month: "2025-04" },
    { issue_id: "ISS-011", developer_id: "dev_002", in_progress_at: "2025-04-12T09:00:00", done_at: "2025-04-16T17:00:00", is_bug: true, month: "2025-04" },
    { issue_id: "ISS-012", developer_id: "dev_002", in_progress_at: "2025-03-05T09:00:00", done_at: "2025-03-07T16:00:00", is_bug: false, month: "2025-03" },
    { issue_id: "ISS-013", developer_id: "dev_002", in_progress_at: "2025-03-12T10:00:00", done_at: "2025-03-14T17:00:00", is_bug: false, month: "2025-03" },
    { issue_id: "ISS-014", developer_id: "dev_002", in_progress_at: "2025-02-04T09:00:00", done_at: "2025-02-07T15:00:00", is_bug: true, month: "2025-02" },
    { issue_id: "ISS-015", developer_id: "dev_002", in_progress_at: "2025-02-14T10:00:00", done_at: "2025-02-17T16:00:00", is_bug: false, month: "2025-02" },
    { issue_id: "ISS-016", developer_id: "dev_003", in_progress_at: "2025-04-01T09:00:00", done_at: "2025-04-05T18:00:00", is_bug: true, month: "2025-04" },
    { issue_id: "ISS-017", developer_id: "dev_003", in_progress_at: "2025-04-08T10:00:00", done_at: "2025-04-11T16:00:00", is_bug: false, month: "2025-04" },
    { issue_id: "ISS-018", developer_id: "dev_003", in_progress_at: "2025-04-14T09:00:00", done_at: "2025-04-17T17:00:00", is_bug: true, month: "2025-04" },
    { issue_id: "ISS-019", developer_id: "dev_003", in_progress_at: "2025-03-03T09:00:00", done_at: "2025-03-08T17:00:00", is_bug: false, month: "2025-03" },
    { issue_id: "ISS-020", developer_id: "dev_003", in_progress_at: "2025-03-11T10:00:00", done_at: "2025-03-13T15:00:00", is_bug: true, month: "2025-03" },
    { issue_id: "ISS-021", developer_id: "dev_003", in_progress_at: "2025-02-06T09:00:00", done_at: "2025-02-10T16:00:00", is_bug: false, month: "2025-02" },
    { issue_id: "ISS-022", developer_id: "dev_003", in_progress_at: "2025-02-17T10:00:00", done_at: "2025-02-20T17:00:00", is_bug: true, month: "2025-02" }
];

// Table 3: Fact_Pull_Requests — tracks PR open and merge timestamps

export const pullRequests = [
    // April 2025
    { pr_id: "PR-001", developer_id: "dev_001", opened_at: "2025-04-01T08:00:00", merged_at: "2025-04-02T14:00:00", month: "2025-04" },
    { pr_id: "PR-002", developer_id: "dev_001", opened_at: "2025-04-05T09:00:00", merged_at: "2025-04-08T11:00:00", month: "2025-04" },
    { pr_id: "PR-003", developer_id: "dev_001", opened_at: "2025-04-10T10:00:00", merged_at: null, month: "2025-04" },

    // March 2025
    { pr_id: "PR-004", developer_id: "dev_001", opened_at: "2025-03-02T09:00:00", merged_at: "2025-03-04T16:00:00", month: "2025-03" },
    { pr_id: "PR-005", developer_id: "dev_001", opened_at: "2025-03-08T10:00:00", merged_at: "2025-03-10T15:00:00", month: "2025-03" },
    { pr_id: "PR-006", developer_id: "dev_001", opened_at: "2025-03-15T11:00:00", merged_at: "2025-03-18T14:00:00", month: "2025-03" },

    // February 2025
    { pr_id: "PR-007", developer_id: "dev_001", opened_at: "2025-02-03T09:00:00", merged_at: "2025-02-05T17:00:00", month: "2025-02" },
    { pr_id: "PR-008", developer_id: "dev_001", opened_at: "2025-02-10T08:00:00", merged_at: "2025-02-12T16:00:00", month: "2025-02" },
    { pr_id: "PR-009", developer_id: "dev_001", opened_at: "2025-02-20T09:00:00", merged_at: "2025-02-22T15:00:00", month: "2025-02" },
    { pr_id: "PR-010", developer_id: "dev_002", opened_at: "2025-04-02T08:00:00", merged_at: "2025-04-03T16:00:00", month: "2025-04" },
    { pr_id: "PR-011", developer_id: "dev_002", opened_at: "2025-04-08T09:00:00", merged_at: "2025-04-10T14:00:00", month: "2025-04" },
    { pr_id: "PR-012", developer_id: "dev_002", opened_at: "2025-04-13T10:00:00", merged_at: "2025-04-15T17:00:00", month: "2025-04" },
    { pr_id: "PR-013", developer_id: "dev_002", opened_at: "2025-04-18T09:00:00", merged_at: null, month: "2025-04" },
    { pr_id: "PR-014", developer_id: "dev_002", opened_at: "2025-03-05T08:00:00", merged_at: "2025-03-07T15:00:00", month: "2025-03" },
    { pr_id: "PR-015", developer_id: "dev_002", opened_at: "2025-03-13T09:00:00", merged_at: "2025-03-15T16:00:00", month: "2025-03" },
    { pr_id: "PR-016", developer_id: "dev_002", opened_at: "2025-02-05T08:00:00", merged_at: "2025-02-07T14:00:00", month: "2025-02" },
    { pr_id: "PR-017", developer_id: "dev_002", opened_at: "2025-02-15T09:00:00", merged_at: "2025-02-17T16:00:00", month: "2025-02" },
    { pr_id: "PR-018", developer_id: "dev_003", opened_at: "2025-04-01T08:30:00", merged_at: "2025-04-04T17:00:00", month: "2025-04" },
    { pr_id: "PR-019", developer_id: "dev_003", opened_at: "2025-04-09T09:00:00", merged_at: "2025-04-12T15:00:00", month: "2025-04" },
    { pr_id: "PR-020", developer_id: "dev_003", opened_at: "2025-04-15T10:00:00", merged_at: null, month: "2025-04" },
    { pr_id: "PR-021", developer_id: "dev_003", opened_at: "2025-03-04T08:00:00", merged_at: "2025-03-07T16:00:00", month: "2025-03" },
    { pr_id: "PR-022", developer_id: "dev_003", opened_at: "2025-03-12T09:00:00", merged_at: "2025-03-14T17:00:00", month: "2025-03" },
    { pr_id: "PR-023", developer_id: "dev_003", opened_at: "2025-02-07T08:00:00", merged_at: "2025-02-10T15:00:00", month: "2025-02" },
    { pr_id: "PR-024", developer_id: "dev_003", opened_at: "2025-02-18T09:00:00", merged_at: "2025-02-21T16:00:00", month: "2025-02" }
];

// Table 4: Fact_CI_Deployments — records each deployment and its outcome
// status: "success" or "failed"
export const deployments = [
    // April 2025
    { deploy_id: "DEP-001", developer_id: "dev_001", status: "success", deployed_at: "2025-04-02T15:00:00", month: "2025-04" },
    { deploy_id: "DEP-002", developer_id: "dev_001", status: "failed", deployed_at: "2025-04-06T12:00:00", month: "2025-04" },
    { deploy_id: "DEP-003", developer_id: "dev_001", status: "success", deployed_at: "2025-04-09T16:00:00", month: "2025-04" },

    // March 2025
    { deploy_id: "DEP-004", developer_id: "dev_001", status: "success", deployed_at: "2025-03-04T17:00:00", month: "2025-03" },
    { deploy_id: "DEP-005", developer_id: "dev_001", status: "success", deployed_at: "2025-03-11T14:00:00", month: "2025-03" },
    { deploy_id: "DEP-006", developer_id: "dev_001", status: "success", deployed_at: "2025-03-19T15:00:00", month: "2025-03" },

    // February 2025
    { deploy_id: "DEP-007", developer_id: "dev_001", status: "success", deployed_at: "2025-02-05T18:00:00", month: "2025-02" },
    { deploy_id: "DEP-008", developer_id: "dev_001", status: "failed", deployed_at: "2025-02-13T11:00:00", month: "2025-02" },
    { deploy_id: "DEP-009", developer_id: "dev_001", status: "success", deployed_at: "2025-02-22T16:00:00", month: "2025-02" },
    { deploy_id: "DEP-010", developer_id: "dev_002", status: "success", deployed_at: "2025-04-03T17:00:00", month: "2025-04" },
    { deploy_id: "DEP-011", developer_id: "dev_002", status: "success", deployed_at: "2025-04-10T15:00:00", month: "2025-04" },
    { deploy_id: "DEP-012", developer_id: "dev_002", status: "failed", deployed_at: "2025-04-14T11:00:00", month: "2025-04" },
    { deploy_id: "DEP-013", developer_id: "dev_002", status: "success", deployed_at: "2025-04-16T16:00:00", month: "2025-04" },
    { deploy_id: "DEP-014", developer_id: "dev_002", status: "success", deployed_at: "2025-03-07T16:00:00", month: "2025-03" },
    { deploy_id: "DEP-015", developer_id: "dev_002", status: "success", deployed_at: "2025-03-15T17:00:00", month: "2025-03" },
    { deploy_id: "DEP-016", developer_id: "dev_002", status: "success", deployed_at: "2025-02-07T15:00:00", month: "2025-02" },
    { deploy_id: "DEP-017", developer_id: "dev_002", status: "failed", deployed_at: "2025-02-17T12:00:00", month: "2025-02" },
    { deploy_id: "DEP-018", developer_id: "dev_002", status: "success", deployed_at: "2025-02-20T16:00:00", month: "2025-02" },
    { deploy_id: "DEP-019", developer_id: "dev_003", status: "success", deployed_at: "2025-04-04T18:00:00", month: "2025-04" },
    { deploy_id: "DEP-020", developer_id: "dev_003", status: "failed", deployed_at: "2025-04-08T10:00:00", month: "2025-04" },
    { deploy_id: "DEP-021", developer_id: "dev_003", status: "success", deployed_at: "2025-04-13T16:00:00", month: "2025-04" },
    { deploy_id: "DEP-022", developer_id: "dev_003", status: "success", deployed_at: "2025-03-07T17:00:00", month: "2025-03" },
    { deploy_id: "DEP-023", developer_id: "dev_003", status: "success", deployed_at: "2025-03-14T15:00:00", month: "2025-03" },
    { deploy_id: "DEP-024", developer_id: "dev_003", status: "failed", deployed_at: "2025-02-10T11:00:00", month: "2025-02" },
    { deploy_id: "DEP-025", developer_id: "dev_003", status: "success", deployed_at: "2025-02-21T16:00:00", month: "2025-02" }
];
