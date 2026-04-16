// File: src/components/student/ComplaintManager.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ComplaintManager = () => {
    const [complaints, setComplaints] = useState([]);
    const [formData, setFormData] = useState({ subject: '', description: '' });
    const [message, setMessage] = useState({ text: '', type: '' }); // type can be 'success' or 'error'

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            // NOTE: While testing frontend-only, this will fail and leave the array empty.
            // That is perfect, because it will let you see the beautiful new Empty State!
            const response = await api.get('/student/complaints');
            setComplaints(response.data);
        } catch (error) {
            console.log("Running in frontend-only mode or failed to fetch.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        try {
            // Frontend testing mock: If backend isn't connected, we just simulate adding it to the list
            if (localStorage.getItem('token') === 'dummy-token') {
                const newComplaint = {
                    id: Date.now(),
                    subject: formData.subject,
                    description: formData.description,
                    status: 'OPEN',
                    createdAt: new Date().toISOString()
                };
                setComplaints([newComplaint, ...complaints]);
                setMessage({ text: 'Complaint submitted successfully!', type: 'success' });
                setFormData({ subject: '', description: '' });
                return;
            }

            // Real backend code
            await api.post('/student/complaints', formData);
            setMessage({ text: 'Complaint submitted successfully!', type: 'success' });
            setFormData({ subject: '', description: '' }); 
            fetchComplaints(); 
        } catch (error) {
            setMessage({ text: 'Failed to submit complaint. Please try again.', type: 'error' });
        }
    };

    return (
        <div>
            {/* --- SUBMIT COMPLAINT FORM --- */}
            <div className="manager-container">
                <h3>Raise a New Complaint</h3>
                
                {message.text && (
                    <div className="alert" style={{ 
                        backgroundColor: message.type === 'success' ? 'var(--teal-light)' : '#fee2e2',
                        color: message.type === 'success' ? 'var(--primary-teal)' : '#ef4444',
                        borderColor: message.type === 'success' ? 'var(--primary-teal)' : '#ef4444'
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--text-dark)', fontSize: '0.9rem' }}>
                            Subject
                        </label>
                        <input 
                            type="text" 
                            value={formData.subject} 
                            onChange={(e) => setFormData({...formData, subject: e.target.value})} 
                            required 
                            placeholder="e.g., Broken Window, No Hot Water in Block A"
                        />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--text-dark)', fontSize: '0.9rem' }}>
                            Description
                        </label>
                        <textarea 
                            value={formData.description} 
                            onChange={(e) => setFormData({...formData, description: e.target.value})} 
                            required 
                            rows="4"
                            placeholder="Please provide specific details about the issue..."
                        />
                    </div>
                    <button type="submit" className="submit-btn" style={{ width: 'auto' }}>
                        Submit Complaint
                    </button>
                </form>
            </div>

            {/* --- COMPLAINT HISTORY TABLE --- */}
            <div className="manager-container">
                <h3>My Complaint History</h3>
                
                {complaints.length === 0 ? (
                    /* The Zero-Data Empty State */
                    <div className="empty-state">
                        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        <h3 style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '8px', fontSize: '1.2rem' }}>No Complaints Yet</h3>
                        <p style={{ fontSize: '0.9rem' }}>You haven't submitted any complaints. If you face any issues, raise them above!</p>
                    </div>
                ) : (
                    /* The Populated Data Table */
                    <div style={{ overflowX: 'auto' }}>
                        <table className="student-table">
                            <thead>
                                <tr>
                                    <th>Date Submitted</th>
                                    <th>Subject</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {complaints.map((complaint) => (
                                    <tr key={complaint.id}>
                                        <td style={{ color: 'var(--text-muted)' }}>
                                            {new Date(complaint.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </td>
                                        <td style={{ fontWeight: '500', color: 'var(--text-dark)' }}>
                                            {complaint.subject}
                                        </td>
                                        <td style={{ color: 'var(--text-muted)', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {complaint.description}
                                        </td>
                                        <td>
                                            <span style={{
                                                padding: '4px 10px',
                                                borderRadius: '20px',
                                                fontSize: '0.8rem',
                                                fontWeight: '600',
                                                backgroundColor: complaint.status === 'RESOLVED' ? '#dcfce7' : '#fef9c3',
                                                color: complaint.status === 'RESOLVED' ? '#15803d' : '#a16207',
                                                border: `1px solid ${complaint.status === 'RESOLVED' ? '#bbf7d0' : '#fef08a'}`
                                            }}>
                                                {complaint.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ComplaintManager;