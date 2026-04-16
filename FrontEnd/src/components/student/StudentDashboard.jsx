// File: src/components/student/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import ProfileView from './ProfileView';
import LeaveManager from './LeaveManager';
import ComplaintManager from './ComplaintManager';
import Topbar from '../topbar.jsx';
import '../Dashboard.css';

const StudentDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState({ roomNumber: 'Unassigned', approvedLeaves: 0, openComplaints: 0 });

    useEffect(() => {
        const fetchStudentStats = async () => {
            try {
                const response = await api.get('/student/stats');
                if (response.data) setStats(response.data);
            } catch (error) {
                console.error("Failed to load student stats from server.");
            }
        };
        if (activeTab === 'dashboard') fetchStudentStats();
    }, [activeTab]);

    return (
        <div className="dashboard-page-bg">
            <div className="app-container">
                <aside className="sidebar">
                    <div className="sidebar-logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        <h2>HostelHub</h2>
                    </div>
                    
                    <ul className="nav-links">
                        <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> Overview
                        </li>
                        <li className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> My Profile
                        </li>
                        <li className={activeTab === 'leaves' ? 'active' : ''} onClick={() => setActiveTab('leaves')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> Leave Requests
                        </li>
                        <li className={activeTab === 'complaints' ? 'active' : ''} onClick={() => setActiveTab('complaints')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> Complaints
                        </li>
                    </ul>
                </aside>

                <main className="main-content">
                    <Topbar 
                        title={activeTab === 'dashboard' ? 'Student Overview' : activeTab === 'profile' ? 'My Profile' : activeTab === 'leaves' ? 'Leave Management' : 'Help & Support'} 
                        roleName="Student" 
                        onMenuAction={setActiveTab}
                    />
                    
                    <div className="content-canvas">
                        <h2 className="welcome-text">Welcome to your Personal Hub </h2>
                        
                        {activeTab === 'dashboard' && (
                            <>
                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>My Status</h3>
                                <div className="metrics-grid">
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Room Allocation</h4>
                                            <h2 style={{ fontSize: stats.roomNumber === 'Unassigned' ? '1.2rem' : '1.8rem' }}>
                                                {stats.roomNumber}
                                            </h2>
                                        </div>
                                    </div>
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#dcfce7', color: '#22c55e' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Approved Leaves</h4>
                                            <h2>{stats.approvedLeaves}</h2>
                                        </div>
                                    </div>
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#fef9c3', color: '#eab308' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Active Complaints</h4>
                                            <h2>{stats.openComplaints}</h2>
                                        </div>
                                    </div>
                                </div>

                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>Quick Links</h3>
                                <div className="quick-actions-grid">
                                    <div className="action-card" onClick={() => setActiveTab('leaves')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                        <h4>Apply for Leave</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Going home for the weekend?</p>
                                    </div>
                                    <div className="action-card" onClick={() => setActiveTab('complaints')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                        <h4>Report an Issue</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Maintenance or facility problems</p>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'profile' && <ProfileView />}
                        {activeTab === 'leaves' && <LeaveManager />}
                        {activeTab === 'complaints' && <ComplaintManager />}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StudentDashboard;