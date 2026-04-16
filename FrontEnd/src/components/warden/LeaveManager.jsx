// File: hostel-frontend/src/components/warden/LeaveManager.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const LeaveManager = () => {
    const [leaves, setLeaves] = useState([]);

    const fetchLeaves = async () => {
        try {
            const response = await api.get('/warden/leaves');
            setLeaves(response.data);
        } catch (error) {
            console.error("Error fetching leaves", error);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const handleStatusUpdate = async (leaveId, newStatus) => {
        try {
            await api.put(`/warden/leaves/${leaveId}/status`, { status: newStatus });
            fetchLeaves(); // Refresh list after update
        } catch (error) {
            alert("Failed to update leave status.");
        }
    };

    const pendingLeaves = leaves.filter(l => l.status === 'PENDING');
    const pastLeaves = leaves.filter(l => l.status !== 'PENDING');

    return (
        <div className="directory-container">
            <h3>Pending Leave Requests</h3>
            {pendingLeaves.length === 0 ? <p>No pending requests.</p> : (
                <table className="student-table">
                    <thead>
                        <tr><th>Student</th><th>Room</th><th>Start</th><th>End</th><th>Reason</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {pendingLeaves.map(leave => (
                            <tr key={leave.id}>
                                <td>{leave.student.user.name}</td>
                                <td>{leave.student.roomNumber}</td>
                                <td>{leave.startDate}</td>
                                <td>{leave.endDate}</td>
                                <td>{leave.reason}</td>
                                <td>
                                    <button onClick={() => handleStatusUpdate(leave.id, 'APPROVED')} style={{ background: '#27ae60', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '3px', marginRight: '5px', cursor: 'pointer' }}>Approve</button>
                                    <button onClick={() => handleStatusUpdate(leave.id, 'REJECTED')} style={{ background: '#e74c3c', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Reject</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h3 style={{ marginTop: '30px' }}>Leave History</h3>
            <table className="student-table">
                <thead>
                    <tr><th>Student</th><th>Dates</th><th>Reason</th><th>Status</th></tr>
                </thead>
                <tbody>
                    {pastLeaves.map(leave => (
                        <tr key={leave.id}>
                            <td>{leave.student.user.name}</td>
                            <td>{leave.startDate} to {leave.endDate}</td>
                            <td>{leave.reason}</td>
                            <td><strong>{leave.status}</strong></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LeaveManager;