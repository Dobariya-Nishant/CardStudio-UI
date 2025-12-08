import React from "react";
import { useNavigate } from "react-router-dom";
import "./Topbar.css";
import cardstudioImage from "../../assets/cardstudio.png";
import { networkRequest } from "../../utils/networkRequest";
import API_ENDPOINTS from "../../api/apiConfig";

const Topbar = ({ onLoginClick }) => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userData = JSON.parse(localStorage.getItem("userData"));
    const email = userData?.user?.email || userData?.email || "info@greetingscards.com";

    const handleLogout = async () => {
        try {
            const response = await networkRequest("DELETE", API_ENDPOINTS.LOGOUT);
            if (response.statusCode === 200 || response.statusCode === 201) {
                localStorage.removeItem("token");
                localStorage.removeItem("userData");
                localStorage.setItem("logoutMessage", "You have successfully logged out!");
                navigate("/");
            } else {
                console.error("Logout failed with response:", response.data?.message || "Unknown error");
            }
        } catch (error) {
            if (error.response) {
                console.error("Server response error:", error.response.data);
            }
        }
    };

    return (
        <div className="topbar">
            <div className="contact-info">
                <span>
                    📞 <span className="hide-on-mobile">+1 (012) 345 - 6789</span>
                </span>
                <span>
                    ✉️ <span className="hide-on-mobile">{email}</span>
                </span>
            </div>
            <div className="logo">
                <img src={cardstudioImage} alt="Card Studio" />
            </div>
            <div className="actions">
                {!token && (
                    <button className="login-btn" onClick={onLoginClick}>Login</button>
                )}
                {token && userData && (
                    <button className="login-btn" onClick={handleLogout}>Logout</button>
                )}
                <button className="upgrade-btn">Upgrade to Premium</button>
            </div>
        </div>
    );
};

export default Topbar;