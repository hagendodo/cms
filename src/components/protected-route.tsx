import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface ProtectedRouteProps {
    /**
     * The path to redirect to if the user is not authenticated.
     * @default '/'
     */
    redirectPath?: string;
}

/**
 * A component that checks for an 'authToken' in localStorage.
 * If the token exists, it renders the child routes using <Outlet />.
 * If not, it redirects the user to the specified 'redirectPath'.
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    redirectPath = '/',
}) => {
    const token = localStorage.getItem('authToken');

    if (!token) {
        // User is not authenticated, redirect to the specified path
        return <Navigate to={redirectPath} replace />;
    }

    // User is authenticated, render the nested child route
    return <Outlet />;
};

export default ProtectedRoute;