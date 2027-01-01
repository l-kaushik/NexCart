
import { useContext } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute() {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  
  // Wait until the existing session has been restored.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Restoring your session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/auth"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
