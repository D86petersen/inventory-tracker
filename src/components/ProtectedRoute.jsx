import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const useAuth = () => {
  // For this mock, we'll just check for a value in localStorage.
  // In a real app, this would involve validating a token.
  const user = localStorage.getItem('isLoggedIn');
  return user && user === 'true';
};

const ProtectedRoute = () => {
  const isAuth = useAuth();
  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
