// File: hostel-frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/auth/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Placeholder imports (Create these dummy files to prevent compilation errors)
import AdminDashboard from './components/admin/AdminDashboard';
import WardenDashboard from './components/warden/WardenDashboard';
import StudentDashboard from './components/student/StudentDashboard';

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Route */}
                <Route path="/" element={<Login />} />

                {/* Protected Admin Routes */}
                <Route 
                    path="/admin/*" 
                    element={
                        <ProtectedRoute allowedRoles={['ADMIN']}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    } 
                />

                {/* Protected Warden Routes */}
                <Route 
                    path="/warden/*" 
                    element={
                        <ProtectedRoute allowedRoles={['WARDEN']}>
                            <WardenDashboard />
                        </ProtectedRoute>
                    } 
                />

                {/* Protected Student Routes */}
                <Route 
                    path="/student/*" 
                    element={
                        <ProtectedRoute allowedRoles={['STUDENT']}>
                            <StudentDashboard />
                        </ProtectedRoute>
                    } 
                />
            </Routes>
        </Router>
    );
}

export default App;