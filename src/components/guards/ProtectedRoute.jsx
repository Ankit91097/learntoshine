import React from 'react';
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ redirectPath = '/', children }) => {
  const { isAuthenticated, authInitialized } = useAuth();

  if (!authInitialized) {
    return null; // Or a subtle loader while verifying session
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
