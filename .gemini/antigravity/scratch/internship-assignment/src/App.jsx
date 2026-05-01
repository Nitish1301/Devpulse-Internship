// App.jsx
// Root component. Sets up React Router with 3 routes:
//   /           → IC Dashboard (main developer page)
//   /metric/:id → Metric Detail page
//   /manager    → Manager Dashboard page
// Also contains the top navigation bar.

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import ICDashboard from './pages/ICDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import MetricDetailPage from './pages/MetricDetailPage';

// NavLink highlights the active route with an underline
function NavLink({ to, children }) {
    const { pathname } = useLocation();
    // "/" is only active when exactly at root; "/manager" is active when at /manager
    const isActive = to === '/'
        ? pathname === '/'
        : pathname.startsWith(to);
    return (
        <Link to={to} className={`nav-link${isActive ? ' nav-link-active' : ''}`}>
            {children}
        </Link>
    );
}

function NavWrapper() {
    return (
        <nav className="top-nav">
            <div className="nav-inner">
                <span className="nav-brand">DevPulse</span>
                <div className="nav-links">
                    <NavLink to="/">My Dashboard</NavLink>
                    <NavLink to="/manager">Manager Dashboard</NavLink>
                </div>
            </div>
        </nav>
    );
}

function App() {
    return (
        <Router>
            <NavWrapper />
            <main>
                <Routes>
                    <Route path="/" element={<ICDashboard />} />
                    <Route path="/metric/:metricName" element={<MetricDetailPage />} />
                    <Route path="/manager" element={<ManagerDashboard />} />
                </Routes>
            </main>
        </Router>
    );
}

export default App;
