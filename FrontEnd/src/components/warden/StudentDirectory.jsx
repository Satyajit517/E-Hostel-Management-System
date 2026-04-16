// File: hostel-frontend/src/components/warden/StudentDirectory.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './Warden.css';

const StudentDirectory = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await api.get('/warden/students');
            setStudents(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load students. Ensure you are assigned to a block.');
            setLoading(false);
        }
    };

    if (loading) return <div>Loading student data...</div>;
    if (error) return <div className="alert">{error}</div>;

    return (
        <div className="directory-container">
            <h3>Students in Allocated Block</h3>
            {students.length === 0 ? (
                <p>No students are currently assigned to your block.</p>
            ) : (
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Student ID</th>
                            <th>Room</th>
                            <th>Mess Plan</th>
                            <th>Laundry Schedule</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.user.name}</td>
                                <td>{student.user.username}</td>
                                <td>{student.roomNumber}</td>
                                <td>{student.messType}</td>
                                <td>{student.laundrySchedule}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentDirectory;