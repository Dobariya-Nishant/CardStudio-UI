import React, { useState } from "react";
// import Topbar from "../components/Topbar";
// import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DiscoverSection from "../components/DiscoverSection";
import FeaturesSection from "../components/FeaturesSection";
import CardTemplateGallery from "../components/CardTemplateGallery";
import GiftHeroSection from "../components/GiftHeroSection";
import TemplateSection from "../components/TemplateSection";
import HowItWorks from "../components/HowItWorks";
import PricingPlans from "../components/PricingPlans";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";
// import LoginSignupModal from "../components/LoginSignupModal";

const Home = () => {
    // const [isModalOpen, setIsModalOpen] = useState(false);
    // const [isLoginMode, setIsLoginMode] = useState(true);

    // const openLogin = () => {
    //     setIsModalOpen(true);
    //     setIsLoginMode(true);
    // };

    // const toggleMode = () => {
    //     setIsLoginMode(!isLoginMode);
    // };

    return (
        <>
            {/* <Topbar onLoginClick={openLogin} />
            <Navbar /> */}
            <HeroSection />
            <DiscoverSection />
            <FeaturesSection />
            <CardTemplateGallery />
            <GiftHeroSection />
            <TemplateSection />
            <HowItWorks />
            <PricingPlans />
            <TestimonialsSection />
            <Footer />
            {/* <LoginSignupModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                isLoginMode={isLoginMode}
                toggleMode={toggleMode}
            /> */}
        </>
    );
};

export default Home;
