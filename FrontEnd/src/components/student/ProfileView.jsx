// File: hostel-frontend/src/components/student/ProfileView.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ProfileView = () => {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/student/profile');
                setProfile(response.data);
            } catch (error) {
                console.error("Failed to load profile", error);
            }
        };
        fetchProfile();
    }, []);

    if (!profile) return <div>Loading profile...</div>;

    return (
        <div className="manager-container">
            <h3>Welcome, {profile.user.name}</h3>
            <p><strong>Student ID:</strong> {profile.user.username}</p>
            <p><strong>Allocated Block:</strong> {profile.block ? profile.block.blockName : 'Pending Allocation'}</p>
            <p><strong>Room Number:</strong> {profile.roomNumber}</p>
            
            <hr style={{ margin: '20px 0', borderTop: '1px solid #eee' }}/>
            
            <h4>My Schedules</h4>
            <div className="alert" style={{ backgroundColor: '#e8f4f8', color: '#0c5460' }}>
                <strong>Mess Plan:</strong> {profile.messType} <br/>
                <strong>Laundry Schedule:</strong> {profile.laundrySchedule}
            </div>
        </div>
    );
};

export default ProfileView;