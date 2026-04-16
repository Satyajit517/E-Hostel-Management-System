// File: src/components/admin/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import BlockManager from './BlockManager';
import UserManager from './UserManager';
import Topbar from '../topbar.jsx';
import '../Dashboard.css'; 

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState({ totalStudents: 0, totalWardens: 0, totalBlocks: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSystemStats = async () => {
            try {
                const response = await api.get('/admin/stats'); 
                if (response.data) setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch system stats or backend offline.");
            }
        };
        if (activeTab === 'dashboard') fetchSystemStats();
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
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> Dashboard
                        </li>
                        <li className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg> Manage Users
                        </li>
                        <li className={activeTab === 'blocks' ? 'active' : ''} onClick={() => setActiveTab('blocks')}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18"></path><path d="M9 8h1"></path><path d="M9 12h1"></path><path d="M9 16h1"></path><path d="M14 8h1"></path><path d="M14 12h1"></path><path d="M14 16h1"></path><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path></svg> Hostel Blocks
                        </li>
                    </ul>
                </aside>

                <main className="main-content">
                    <Topbar 
                        title={activeTab === 'dashboard' ? 'System Overview' : activeTab === 'users' ? 'User Provisioning' : 'Infrastructure'} 
                        roleName="System Admin" 
                        onMenuAction={setActiveTab}
                    />
                    
                    <div className="content-canvas">
                        <h2 className="welcome-text">Welcome Back, Admin! </h2>
                        
                        {activeTab === 'dashboard' && (
                            <>
                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>System Status</h3>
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
                                        <div className="metric-icon" style={{ background: '#dcfce7', color: '#22c55e' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Active Wardens</h4>
                                            <h2>{stats.totalWardens}</h2>
                                        </div>
                                    </div>
                                    <div className="metric-card">
                                        <div className="metric-icon" style={{ background: '#fee2e2', color: '#ef4444' }}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18"></path><path d="M9 8h1"></path><path d="M9 12h1"></path><path d="M9 16h1"></path><path d="M14 8h1"></path><path d="M14 12h1"></path><path d="M14 16h1"></path><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path></svg>
                                        </div>
                                        <div className="metric-info">
                                            <h4>Hostel Blocks</h4>
                                            <h2>{stats.totalBlocks}</h2>
                                        </div>
                                    </div>
                                </div>

                                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-dark)' }}>Quick Actions</h3>
                                <div className="quick-actions-grid">
                                    <div className="action-card" onClick={() => setActiveTab('blocks')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                        <h4>Create New Block</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Setup hostel infrastructure</p>
                                    </div>
                                    <div className="action-card" onClick={() => setActiveTab('users')}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
                                        <h4>Register User</h4>
                                        <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>Add a student or warden</p>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'blocks' && <BlockManager />}
                        {activeTab === 'users' && <UserManager />}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;