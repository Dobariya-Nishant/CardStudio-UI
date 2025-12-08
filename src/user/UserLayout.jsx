import React, { useState, useContext } from "react";
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Topbar from './components/Topbar';
import LoginSignupModal from "./components/LoginSignupModal";
import { useLocation } from "react-router-dom";
//import { useCard } from "../context/cardContext";
// import LoginSignupModal from "../components/LoginSignupModal";

const UserLayout = () => {
    const location = useLocation();
    const isEditCardPage = location.pathname.startsWith("/edit-card");
    const isAIVideoPage = location.pathname.startsWith("/ai-videos");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(true);

    //const { state, dispatch } = useCard();

    const openLogin = () => {
        setIsModalOpen(true);
        setIsLoginMode(true);
    };

    const toggleMode = (mode) => {
        //setIsLoginMode(!isLoginMode);
        if (typeof mode === "boolean") {
            setIsLoginMode(mode);
        } else {
            setIsLoginMode(!isLoginMode);
        }
        setIsModalOpen(true);
    };

    const hideLayout = isEditCardPage || isAIVideoPage;
    return (
        <div>
            {/* {!state.isCardEdit && <Topbar onLoginClick={openLogin} />}
            {!state.isCardEdit && <Navbar />} */}
            {/* {!isEditCardPage && <Topbar onLoginClick={openLogin} />}
            {!isEditCardPage && <Navbar />} */}
            {!hideLayout && <Topbar onLoginClick={openLogin} />}
            {!hideLayout && <Navbar />}

            <Outlet context={{ openLoginModal: openLogin }} />
            <LoginSignupModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                isLoginMode={isLoginMode}
                toggleMode={toggleMode}
            />
        </div>
    );
};

export default UserLayout;
