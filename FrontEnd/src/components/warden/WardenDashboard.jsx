// File: src/components/warden/WardenDashboard.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import StudentDirectory from './StudentDirectory';
import LeaveManager from './LeaveManager';
import ComplaintManager from './ComplaintManager';
import Topbar from '../topbar.jsx';
import '../Dashboard.css';

const WardenDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState({ totalStudents: 0, pendingLeaves: 0, openComplaints: 0 });

    useEffect(() => {
        const fetchWardenStats = async () => {
            try {
                const response = await api.get('/warden/stats');
                if (response.data) setStats(response.data);
            } catch (error) {
                console.error("Failed to load warden stats from server.");
            }
        };
        if (activeTab === 'dashboard') fetchWardenStats();
    }, [activeTab]);

    return (
        <div className="dashboard-page-bg">
            <div className="app-container">
                <aside className="sidebar">
                    <div className="sidebar-logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                        <h2>HostelHub</h2>
                    </div>
                    <ul className="nav-links">
                        <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> Block Overview
                        </li>
                        <li className={activeTab === 'students' ? 'active' : ''} onClick={() => setActiveTab('students')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg> My Students
                        </li>
                        <li className={activeTab === 'leaves' ? 'active' : ''} onClick={() => setActiveTab('leaves')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> Leave Requests
                        </li>
                        <li className={activeTab === 'complaints' ? 'active' : ''} onClick={() => setActiveTab('complaints')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> Complaints
                        </li>
                    </ul>
                </aside>

                <main className="main-content">
                    <Topbar 
                        title={activeTab === 'dashboard' ? 'Block Overview' : activeTab === 'students' ? 'Student Directory' : activeTab === 'leaves' ? 'Leave Management' : 'Complaint Resolution'} 
                        roleName="Block Warden" 
                        onMenuAction={setActiveTab}
                    />
                    
                    <div className="content-canvas">
                        <h2 className="welcome-text">Warden Portal </h2>

                        {activeTab === 'dashboard' && (
                            <>
                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>Current Status</h3>
                                <div className="metrics-grid">
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Total Students</h4>
                                            <h2>{stats.totalStudents}</h2>
                                        </div>
                                    </div>
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#fef9c3', color: '#eab308' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Pending Leaves</h4>
                                            <h2>{stats.pendingLeaves}</h2>
                                        </div>
                                    </div>
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#fee2e2', color: '#ef4444' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Open Complaints</h4>
                                            <h2>{stats.openComplaints}</h2>
                                        </div>
                                    </div>
                                </div>

                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>Needs Attention</h3>
                                <div className="quick-actions-grid">
                                    <div className="action-card" onClick={() => setActiveTab('leaves')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                        <h4>Review Leaves</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Process pending requests</p>
                                    </div>
                                    <div className="action-card" onClick={() => setActiveTab('complaints')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                        <h4>Resolve Complaints</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Check building maintenance</p>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'students' && <StudentDirectory />}
                        {activeTab === 'leaves' && <LeaveManager />}
                        {activeTab === 'complaints' && <ComplaintManager />}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default WardenDashboard;