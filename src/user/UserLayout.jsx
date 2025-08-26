import React, { useState, useContext } from "react";
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Topbar from './components/Topbar';
import LoginSignupModal from "./components/LoginSignupModal";
import { useCard } from "../context/cardContext";
// import LoginSignupModal from "../components/LoginSignupModal";

const UserLayout = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(true);

    const { state, dispatch } = useCard();

    const openLogin = () => {
        setIsModalOpen(true);
        setIsLoginMode(true);
    };

    const toggleMode = () => {
        setIsLoginMode(!isLoginMode);
    };
    return (
        <div>
            {!state.isCardEdit && <Topbar onLoginClick={openLogin} />}
            {!state.isCardEdit && <Navbar />}
            <Outlet />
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
