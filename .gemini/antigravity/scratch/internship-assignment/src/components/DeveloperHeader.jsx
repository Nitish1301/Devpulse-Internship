// DeveloperHeader.jsx
// Displays the developer's name, role, and team at the top of the IC Dashboard.

import React from 'react';

function DeveloperHeader({ developer }) {
    return (
        <div className="dev-header">
            <h1 className="dev-name">{developer.name}</h1>
            <p className="dev-meta">
                {developer.role} &middot; {developer.team} Team
            </p>
        </div>
    );
}

export default DeveloperHeader;
