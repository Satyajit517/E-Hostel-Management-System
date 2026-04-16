// File: src/components/Topbar.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Topbar = ({ title, roleName, onMenuAction }) => {
    const [openMenu, setOpenMenu] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    // Fetch real notifications from your Spring Boot backend
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                // This will hit your backend to get the user's real notifications
                const response = await api.get('/notifications');
                if (response.data) {
                    setNotifications(response.data);
                }
            } catch (error) {
                // Fails silently if the backend endpoint isn't built yet
            }
        };

        fetchNotifications();
        
        // Auto-refresh notifications every 30 seconds (Real-time feel)
        const intervalId = setInterval(fetchNotifications, 30000);
        return () => clearInterval(intervalId);
    }, []);

    const toggleMenu = (menu) => {
        if (openMenu === menu) setOpenMenu(null);
        else setOpenMenu(menu);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const handleAction = (tabName) => {
        setOpenMenu(null); // Close the dropdown menu
        if (onMenuAction) {
            onMenuAction(tabName); // Tell the dashboard to change the screen!
        }
    };

    return (
        <div className="topbar">
            <div className="topbar-title">{title}</div>
            
            <div className="topbar-right">
                
                {/* --- REAL-TIME NOTIFICATION BELL --- */}
                <div className="dropdown-container">
                    <button className="icon-btn" onClick={() => toggleMenu('notifications')}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                        
                        {/* Only show the red badge if there are ACTUAL notifications */}
                        {notifications.length > 0 && (
                            <span className="notification-badge">{notifications.length}</span>
                        )}
                    </button>

                    {openMenu === 'notifications' && (
                        <div className="dropdown-menu">
                            <div className="dropdown-header">
                                <h4>Notifications</h4>
                                <p>{notifications.length > 0 ? `You have ${notifications.length} unread messages` : 'All caught up!'}</p>
                            </div>
                            
                            {/* Dynamically render real notifications from the database */}
                            {notifications.length === 0 ? (
                                <div className="dropdown-item" style={{ color: 'var(--text-muted)', justifyContent: 'center' }}>
                                    No new notifications
                                </div>
                            ) : (
                                notifications.map((notif, index) => (
                                    <div key={notif.id || index} className="dropdown-item">
                                        {notif.icon || '🔔'} {notif.message}
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* --- FUNCTIONAL USER PROFILE --- */}
                <div className="dropdown-container">
                    <button className="profile-btn" onClick={() => toggleMenu('profile')}>
                        <div className="avatar">{roleName.charAt(0)}</div>
                        <span className="profile-name">{roleName}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>

                    {openMenu === 'profile' && (
                        <div className="dropdown-menu">
                            <div className="dropdown-header">
                                <h4>Signed in as</h4>
                                <p style={{ fontWeight: '600', color: 'var(--primary-teal)' }}>{roleName}</p>
                            </div>
                            
                            {/* These now actually trigger the handleAction function */}
                            <div className="dropdown-item" onClick={() => handleAction('profile')}>
                                👤 View Profile
                            </div>
                            <div className="dropdown-item" onClick={() => handleAction('dashboard')}>
                                📊 Dashboard
                            </div>
                            <div className="dropdown-item text-danger" onClick={handleLogout}>
                                🚪 Log Out
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Topbar;