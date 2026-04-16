// File: src/components/warden/ComplaintManager.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ComplaintManager = () => {
    const [complaints, setComplaints] = useState([]);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            // Real API call to your Spring Boot backend
            const response = await api.get('/warden/complaints');
            setComplaints(response.data);
        } catch (error) {
            console.error("Failed to load complaints from server.", error);
        } finally {
            setLoading(false);
        }
    };

    const handleResolve = async (complaintId) => {
        try {
            // Real API call to update database status
            await api.put(`/warden/complaints/${complaintId}/status`, { status: 'RESOLVED' });
            setMessage('Complaint marked as resolved successfully.');
            setTimeout(() => setMessage(''), 3000);
            fetchComplaints(); // Refresh the table automatically
        } catch (error) {
            alert("Failed to resolve complaint. Please check server connection.");
        }
    };

    if (loading) return <div style={{ padding: '20px' }}>Loading complaints...</div>;

    return (
        <div className="directory-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, borderBottom: 'none', paddingBottom: 0 }}>Block Complaints Overview</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', background: 'var(--bg-page)', padding: '6px 12px', borderRadius: '20px' }}>
                    Total: {complaints.length}
                </span>
            </div>

            {message && (
                <div className="alert" style={{ marginBottom: '20px' }}>
                    {message}
                </div>
            )}

            {complaints.length === 0 ? (
                /* Production Empty State - Triggers naturally when DB is empty */
                <div className="empty-state">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <h3 style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '8px', fontSize: '1.2rem' }}>All Caught Up!</h3>
                    <p style={{ fontSize: '0.9rem' }}>There are currently no complaints reported in your allocated block.</p>
                </div>
            ) : (
                /* Production Data Table */
                <div style={{ overflowX: 'auto' }}>
                    <table className="student-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Student</th>
                                <th>Room</th>
                                <th>Issue Summary</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {complaints.map(complaint => (
                                <tr key={complaint.id}>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        {new Date(complaint.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                                    </td>
                                    <td style={{ fontWeight: '500', color: 'var(--text-dark)' }}>
                                        {complaint.student.user.name}
                                    </td>
                                    <td>
                                        <span style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', color: '#475569' }}>
                                            {complaint.student.roomNumber}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ fontWeight: '600', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{complaint.subject}</div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {complaint.description}
                                        </div>
                                    </td>
                                    <td>
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '20px',
                                            fontSize: '0.75rem',
                                            fontWeight: '600',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            backgroundColor: complaint.status === 'RESOLVED' ? '#dcfce7' : '#fef9c3',
                                            color: complaint.status === 'RESOLVED' ? '#15803d' : '#a16207',
                                            border: `1px solid ${complaint.status === 'RESOLVED' ? '#bbf7d0' : '#fef08a'}`
                                        }}>
                                            {complaint.status}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        {complaint.status === 'OPEN' ? (
                                            <button 
                                                onClick={() => handleResolve(complaint.id)} 
                                                style={{ 
                                                    background: 'var(--primary-teal)', 
                                                    color: '#fff', 
                                                    padding: '6px 12px', 
                                                    border: 'none', 
                                                    borderRadius: '6px', 
                                                    cursor: 'pointer',
                                                    fontSize: '0.85rem',
                                                    fontWeight: '500',
                                                    transition: '0.2s'
                                                }}
                                                onMouseOver={(e) => e.target.style.background = 'var(--primary-teal-hover)'}
                                                onMouseOut={(e) => e.target.style.background = 'var(--primary-teal)'}
                                            >
                                                Mark Resolved
                                            </button>
                                        ) : (
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Done ✓</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ComplaintManager;