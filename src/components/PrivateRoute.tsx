// src/components/PrivateRoute.tsx
import React, { type ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useKeycloak } from '../KeycloakContext';

interface PrivateRouteProps {
    children: ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
    const { authenticated, loading } = useKeycloak();

    if (loading) {
        return <div>Loading authentication...</div>;
    }

    if (!authenticated) {
        return <Navigate to="/" replace />; 
    }

    return children;
};

export default PrivateRoute;