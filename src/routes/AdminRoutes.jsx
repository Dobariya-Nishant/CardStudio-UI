import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import AdminLayout from '../admin/AdminLayout';
import AdminLogin from '../admin/pages/AdminLogin';
import Dashboard from '../admin/pages/Dashboard';
import ProtectedAdminRoute from '../routes/ProtectedAdminRoute';
import TrendingCards from '../admin/cards/TrendingCards';
import LatestGreetingCards from '../admin/cards/LatestGreetingCards';
import AddCards from '../admin/cards/AddCards';
import AllCards from '../admin/cards/AllCards';
import MainCategory from '../admin/category/MainCategory';
import SubCategory from '../admin/category/SubCategory';

import CardPreviewPage from '../admin/cardpages/CardPreviewPage';

const AdminRoutes = () => {
    return (
        <Routes>
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedAdminRoute />}>
                <Route element={<AdminLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="TrendingCards" element={<TrendingCards />} />
                    <Route path="LatestGreetingCards" element={<LatestGreetingCards />} />
                    <Route path="AddCards" element={<AddCards />} />
                    <Route path="AllCards" element={<AllCards />} />
                    <Route path="MainCategory" element={<MainCategory />} />
                    <Route path="SubCategory" element={<SubCategory />} />
                    <Route path="preview/:id" element={<CardPreviewPage />} />
                    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default AdminRoutes;
