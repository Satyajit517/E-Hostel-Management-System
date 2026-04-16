// File: hostel-frontend/src/components/student/LeaveManager.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const LeaveManager = () => {
    const [leaves, setLeaves] = useState([]);
    const [formData, setFormData] = useState({ startDate: '', endDate: '', reason: '' });
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        const response = await api.get('/student/leaves');
        setLeaves(response.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/student/leaves', formData);
            setMessage('Leave request submitted successfully.');
            setFormData({ startDate: '', endDate: '', reason: '' });
            fetchLeaves(); // Refresh the list
        } catch (error) {
            setMessage('Failed to submit leave request.');
        }
    };

    return (
        <div>
            <div className="manager-container" style={{ marginBottom: '20px' }}>
                <h3>Apply for Leave</h3>
                {message && <div className="alert">{message}</div>}
                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label>Start Date</label>
                        <input type="date" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} required />
                    </div>
                    <div className="form-group">
                        <label>End Date</label>
                        <input type="date" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} required />
                    </div>
                    <div className="form-group">
                        <label>Reason</label>
                        <input type="text" value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} required />
                    </div>
                    <button type="submit" className="submit-btn">Submit Request</button>
                </form>
            </div>

            <div className="manager-container">
                <h3>My Leave History</h3>
                <table className="student-table">
                    <thead>
                        <tr><th>Start</th><th>End</th><th>Reason</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        {leaves.map((leave) => (
                            <tr key={leave.id}>
                                <td>{leave.startDate}</td>
                                <td>{leave.endDate}</td>
                                <td>{leave.reason}</td>
                                <td><strong>{leave.status}</strong></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeaveManager;