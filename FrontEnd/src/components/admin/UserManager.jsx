// File: hostel-frontend/src/components/admin/UserManager.js
import React, { useState } from 'react';
import api from '../../services/api';

const UserManager = () => {
    const [role, setRole] = useState('STUDENT');
    const [message, setMessage] = useState('');
    
    // Base User Data
    const [userData, setUserData] = useState({ username: '', password: '', name: '' });
    
    // Role Specific Data
    const [studentData, setStudentData] = useState({ blockId: '', roomNumber: '', messType: 'Standard', laundrySchedule: 'Mon-Thu' });
    
    const handleUserSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            if (role === 'WARDEN') {
                const payload = {
                    user: { ...userData, role: 'WARDEN' }
                };
                await api.post('/admin/wardens', payload);
                setMessage('Warden registered successfully!');
            } else {
                const payload = {
                    user: { ...userData, role: 'STUDENT' },
                    roomNumber: studentData.roomNumber,
                    messType: studentData.messType,
                    laundrySchedule: studentData.laundrySchedule
                };
                await api.post(`/admin/students/block/${studentData.blockId}`, payload);
                setMessage('Student registered successfully!');
            }
            // Reset base form
            setUserData({ username: '', password: '', name: '' });
        } catch (error) {
            setMessage('Error registering user. Ensure block ID exists and username is unique.');
        }
    };

    return (
        <div className="manager-container">
            <h3>Register New User</h3>
            {message && <div className="alert">{message}</div>}

            <div className="role-selector">
                <label>Select Role to Register: </label>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="STUDENT">Student</option>
                    <option value="WARDEN">Warden</option>
                </select>
            </div>

            <form onSubmit={handleUserSubmit} className="admin-form">
                {/* Common User Fields */}
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} required />
                </div>
                <div className="form-group">
                    <label>ID / Username</label>
                    <input type="text" value={userData.username} onChange={(e) => setUserData({...userData, username: e.target.value})} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={userData.password} onChange={(e) => setUserData({...userData, password: e.target.value})} required />
                </div>

                {/* Student Specific Fields */}
                {role === 'STUDENT' && (
                    <>
                        <div className="form-group">
                            <label>Target Block ID (Number)</label>
                            <input type="number" value={studentData.blockId} onChange={(e) => setStudentData({...studentData, blockId: e.target.value})} required />
                        </div>
                        <div className="form-group">
                            <label>Room Number</label>
                            <input type="text" value={studentData.roomNumber} onChange={(e) => setStudentData({...studentData, roomNumber: e.target.value})} required />
                        </div>
                    </>
                )}

                <button type="submit" className="submit-btn">Register {role}</button>
            </form>
        </div>
    );
};

export default UserManager;