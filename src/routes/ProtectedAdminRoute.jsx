import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedAdminRoute = () => {
    const isAdminLoggedIn = localStorage.getItem('token');
    return isAdminLoggedIn ? <Outlet /> : <Navigate to="/admin" replace />;
};

export default ProtectedAdminRoute;
