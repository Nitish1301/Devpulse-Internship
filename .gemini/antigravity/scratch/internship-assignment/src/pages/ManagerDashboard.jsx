// ManagerDashboard.jsx
// Optional manager-facing page showing a table of all developers and their metrics.

import React from 'react';
import { useNavigate } from 'react-router-dom';
import ManagerView from '../components/ManagerView';

function ManagerDashboard() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <div className="mgr-header-row">
                <button className="back-btn" onClick={() => navigate('/')}>
                    &larr; IC Dashboard
                </button>
            </div>
            <ManagerView />
        </div>
    );
}

export default ManagerDashboard;
