import React from 'react';
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../hooks/useAuth';

/**
 * Guard component for restricted public routes.
 * If user is authenticated, redirects to redirectPath.
 */
const PublicRoute = ({ restricted = false, redirectPath = '/', children }) => {
  const { isAuthenticated, authInitialized } = useAuth();

  if (!authInitialized) {
    return null;
  }

  if (restricted && isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  return children ? children : <Outlet />;
};

export default PublicRoute;
