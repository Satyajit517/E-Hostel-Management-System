// // File: hostel-frontend/src/components/auth/ProtectedRoute.js
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { jwtDecode } from 'jwt-decode';

// const ProtectedRoute = ({ children, allowedRoles }) => {
//     const token = localStorage.getItem('token');
//     const userRole = localStorage.getItem('role');

//     if (!token) {
//         return <Navigate to="/" replace />;
//     }

//     try {
//         const decodedToken = jwtDecode(token);
//         const currentTime = Date.now() / 1000;
        
//         if (decodedToken.exp < currentTime) {
//             localStorage.clear();
//             return <Navigate to="/" replace />;
//         }
//     } catch (error) {
//         localStorage.clear();
//         return <Navigate to="/" replace />;
//     }

//     if (allowedRoles && !allowedRoles.includes(userRole)) {
//         // Redirect to their respective dashboards if they try to access an unauthorized route
//         if (userRole === 'ADMIN') return <Navigate to="/admin" replace />;
//         if (userRole === 'WARDEN') return <Navigate to="/warden" replace />;
//         if (userRole === 'STUDENT') return <Navigate to="/student" replace />;
//     }

//     return children;
// };

// export default ProtectedRoute;
// File: src/components/auth/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
 import { jwtDecode } from 'jwt-decode'; // Commented out for frontend testing

const ProtectedRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    // 1. Check if ANY token exists (bypass the strict JWT format check)
    if (!token) {
        console.log("No token Found");
        return <Navigate to="/" replace />;
    }

    // ==========================================
    //   REAL JWT VALIDATION (COMMENTED OUT FOR NOW)
      // ==========================================
    try {
        const decodedToken = jwtDecode(token);
        const currentTime = Date.now() / 1000;
        
        if (decodedToken.exp < currentTime) {
            localStorage.clear();
            return <Navigate to="/" replace />;
        }
    } catch (error) {
        localStorage.clear();
        return <Navigate to="/" replace />;
    }
    //========================================== */

    // 2. Check if the user's role matches the allowed roles for this route
    if (allowedRoles && !allowedRoles.includes(userRole)) {
        if (userRole === 'ADMIN') return <Navigate to="/admin" replace />;
        if (userRole === 'WARDEN') return <Navigate to="/warden" replace />;
        if (userRole === 'STUDENT') return <Navigate to="/student" replace />;
    }

    // 3. If everything is good, let them in!
    return children;
};

export default ProtectedRoute;