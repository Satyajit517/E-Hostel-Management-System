// File: src/components/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Login.css';

const Login = () => {
    const [role, setRole] = useState('');
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        if (!role) return setError('Please select a role first.');

        try {
            // 1. Hit the Spring Boot Auth Controller
            const response = await api.post('/auth/login', credentials);
            
            // 2. Extract data from your updated AuthResponse
            const { token, id, role: backendRole, name } = response.data;

            // 3. Verify they selected the correct portal for their account
            if (role !== backendRole) {
                return setError(`Access Denied. This email is registered as a ${backendRole}.`);
            }

        // Mock Login Routing
        localStorage.setItem('token', token);
        localStorage.setItem('userId', id);
        localStorage.setItem('userName', name);
        localStorage.setItem('role', backendRole);

        if (backendRole === 'ADMIN') navigate('/admin');
        else if (backendRole === 'WARDEN') navigate('/warden');
        else if (backendRole === 'STUDENT') navigate('/student');
        }catch(err){
            console.error(err);
            setError('Invalid Username or Password!');
        }
    };

    return (
        <div className="login-page-bg">
            <div className="login-box">
                <div className="login-header">
                    <div className="logo">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                        <h1>HostelHub</h1>
                    </div>
                    <p>Select your role to continue</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="role-grid">
                        <div className={`role-card ${role === 'ADMIN' ? 'active' : ''}`} onClick={() => setRole('ADMIN')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            <span>Admin</span>
                        </div>
                        <div className={`role-card ${role === 'WARDEN' ? 'active' : ''}`} onClick={() => setRole('WARDEN')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                            <span>Warden</span>
                        </div>
                        <div className={`role-card ${role === 'STUDENT' ? 'active' : ''}`} onClick={() => setRole('STUDENT')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            <span>Student</span>
                        </div>
                    </div>

                    <div className="input-group">
                        <input type="text" name="username" placeholder="User ID (e.g., admin, warden, S101)" value={credentials.username} onChange={(e) => setCredentials({...credentials, username: e.target.value})} required />
                    </div>
                    
                    <div className="input-group">
                        <input type="password" name="password" placeholder="Password" value={credentials.password} onChange={(e) => setCredentials({...credentials, password: e.target.value})} required />
                    </div>

                    <button type="submit" className="login-btn">
                        Login {role ? `as ${role.charAt(0) + role.slice(1).toLowerCase()}` : ''}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;