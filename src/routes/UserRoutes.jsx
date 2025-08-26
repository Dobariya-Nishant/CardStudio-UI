import React from 'react';
import { Route, Routes } from 'react-router-dom';
import UserLayout from '../user/UserLayout';
import Home from '../user/pages/Home';
import Template from '../user/pages/Template';
import GreetingCards from '../user/pages/GreetingCards';
import Trending from '../user/pages/Trending';
import Pricing from '../user/pages/Pricing';
import ManageEvent from '../user/pages/ManageEvent';
import BuyGift from '../user/pages/BuyGift';
import EditCardPage from '../user/pages/Card/EditCardPage';
import { CardProvider } from '../context/cardContext';


const UserRoutes = () => (
    <CardProvider>
        <Routes>
            <Route path="/" element={<UserLayout />}>
                <Route index element={<Home />} />
                <Route path="template" element={<Template />} />
                <Route path="greeting-cards" element={<GreetingCards />} />
                <Route path="trending" element={<Trending />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="manage-event" element={<ManageEvent />} />
                <Route path="buy-gift" element={<BuyGift />} />
                <Route path="edit-card" element={<EditCardPage />} />
            </Route>
        </Routes>
    </CardProvider>
);

export default UserRoutes;
