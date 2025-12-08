import React from 'react';
import { Route, Routes } from 'react-router-dom';
import UserLayout from '../user/UserLayout';
import OAuthCallback from '../user/components/OauthCallback';
import Home from '../user/pages/Home';
import AIVideos from '../user/pages/AIVideos';
import GreetingCards from '../user/pages/GreetingCards';
import Trending from '../user/pages/Trending';
import Pricing from '../user/pages/Pricing';
import ManageEvent from '../user/pages/ManageEvent';
import BuyGift from '../user/pages/BuyGift';
import FAQ from '../user/pages/FAQ';
import PrivacyPolicy from '../user/pages/PrivacyPolicy';
import TermsCondition from '../user/pages/TermsCondition';
import ContactUS from '../user/pages/ContactUS';
import Help from '../user/pages/Help';
import PremiumFeature from '../user/pages/PremiumFeature';
import DesignGuidelines from '../user/pages/DesignGuidelines';
import AboutUS from '../user/pages/AboutUS';
import Blog from '../user/pages/Blog';
import BlogDetail from '../user/pages/BlogDetail';
import EditCardPage from '../user/pages/Card/EditCardPage';
import { CardProvider } from '../context/cardContext';

const UserRoutes = () => (
    <CardProvider>
        <Routes>
            <Route path="/" element={<UserLayout />}>
                <Route index element={<Home />} />
                <Route path="ai-videos" element={<AIVideos />} />
                <Route path="greeting-cards" element={<GreetingCards />} />
                <Route path="trending" element={<Trending />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="manage-event" element={<ManageEvent />} />
                <Route path="buy-gift" element={<BuyGift />} />
                <Route path="faq" element={<FAQ />} />
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route path="terms-and-condition" element={<TermsCondition />} />
                <Route path="contact-us" element={<ContactUS />} />
                <Route path="help" element={<Help />} />
                <Route path="premium-feature" element={<PremiumFeature />} />
                <Route path="design-guidelines" element={<DesignGuidelines />} />
                <Route path="about-us" element={<AboutUS />} />
                <Route path="blog" element={<Blog />} />
                <Route path="blog-detail/:id" element={<BlogDetail />} />
                <Route path="edit-card/:id" element={<EditCardPage />} />
                <Route path="/auth/callback" element={<OAuthCallback />} />

                {/* <Route path="*" element={<Home />} /> */}
            </Route>
        </Routes>
    </CardProvider>
);

export default UserRoutes;
