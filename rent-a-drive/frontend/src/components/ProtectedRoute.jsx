// File: /frontend/src/components/ProtectedRoute.jsx
// Protected route component for role-based access

import { Navigate } from 'react-router-dom';
import { authService } from '../services/auth.service';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = authService.getCurrentUser();
  const isAuthenticated = authService.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
