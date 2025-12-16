import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Loader2 } from 'lucide-react'; 
// Ensure this path is correct
import { useAuth } from '../store/AuthContext'; 

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  // 1. IF LOADING: Show a spinner instead of redirecting
  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
          <p className="text-sm text-slate-500 font-medium">Restoring session...</p>
        </div>
      </div>
    );
  }

  // 2. IF NOT LOGGED IN (and loading is done): Redirect to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. CHECK ROLES
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If user has wrong role, kick them out
    return <Navigate to="/login" replace />;
  }

  // 4. ALLOW ACCESS
  return <Outlet />;
};

export default ProtectedRoute;