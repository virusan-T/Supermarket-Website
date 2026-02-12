import { Navigate, Outlet } from 'react-router-dom';

// Simulated authentication check
const isAuthenticated = localStorage.getItem("authToken");  // Check if the user is logged in

function PrivateRoute() {
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
