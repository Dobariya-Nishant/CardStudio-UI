import React, { useState, useEffect } from "react";
import "./LoginSignupModal.css";
import google from "../../assets/google.png"
import facebooks from "../../assets/facebooks.png"
import apple from "../../assets/apple.png"
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from "../../utils/networkRequest";
import { useNavigate } from "react-router-dom";

import { AuthTypeEnum } from "../../enums/oauth";
import { env } from "../../config/env";

const LoginSignupModal = ({ isOpen, onClose, isLoginMode, toggleMode }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isFormValid, setIsFormValid] = useState(true);

    function googleOauthURL(userType) {
        const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";

        const options = {
            redirect_uri:
                env.GOOGLE_REDIRECT_URL || "http://localhost:3000/auth/callback",
            client_id:
                env.GOOGLE_CLIENT_ID ||
                "274136206982-naj76ba4l49nqieh60ce0o4lkep704n3.apps.googleusercontent.com",
            response_type: "code",
            state: JSON.stringify({
                authType: AuthTypeEnum.GOOGLE,
            }),
            scope: [
                "https://www.googleapis.com/auth/userinfo.profile",
                "https://www.googleapis.com/auth/userinfo.email",
            ].join(" "),
        };

        const qs = new URLSearchParams(options);

        const url = `${rootUrl}?${qs.toString()}`;

        window.location.href = url;
    }

    useEffect(() => {
        if (isOpen) {
            setEmail("");
            setPassword("");
            setError("");
            setIsFormValid(true);
        }
    }, [isOpen]);

    const handleSubmit = async () => {
        if (!email || !password) {
            setError("Please fill in both fields.");
            setIsFormValid(false);
            return;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email.");
            setIsFormValid(false);
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            setIsFormValid(false);
            return;
        }
        setError("");
        setIsFormValid(true);
        try {
            const payload = isLoginMode ? API_ENDPOINTS.LOGIN : API_ENDPOINTS.SIGNUP;
            const response = await networkRequest("POST", payload, {
                email,
                password,
            });
            console.log(response);

            if (response.statusCode === 200 && response?.data?.accesstoken) {
                console.log("Login successful", response.data);
                if (isLoginMode) {
                    localStorage.setItem("token", response.data.accesstoken);
                    localStorage.setItem("userData", JSON.stringify(response.data));
                    navigate("/");
                    onClose();
                }
            }
            if (response.statusCode === 201) {
                localStorage.setItem("token", response.data.accesstoken);
                localStorage.setItem("userData", JSON.stringify(response.data));
                navigate("/");
                onClose();
                //toggleMode(true);
                setEmail("");
                setPassword("");
                setError("");
            }
        } catch (error) {
            console.error("Auth error:", error);
            if (error.response && error.response.data) {
                const { statusCode, message } = error.response.data;
                if (statusCode === 404) {
                    setError("User not found. Please check your email or sign up.");
                } else {
                    setError(message || "An error occurred. Please try again.");
                }
            } else {
                setError("An error occurred. Please try again later.");
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>X</button>
                <h2 className="login">{isLoginMode ? "LOG IN" : "SIGN UP"}</h2>
                <div className="social-login">
                    <button
                        className="google"
                        onClick={() => googleOauthURL(AuthTypeEnum.GOOGLE)}
                    >
                        <img src={google} alt="Google" />
                        Log in with Google
                    </button>
                    <button className="facebook"> <img src={facebooks} alt="facebook" />Log in with Facebook</button>
                    <button className="apple"> <img src={apple} alt="apple" />Log in with Apple</button>
                    <button className="card-studio" style={{ backgroundColor: "black", color: "#FFF" }}>Log in with Card Studio</button>
                </div>
                <div className="dividers">
                    <span>OR log in with Email</span>
                </div>
                <input
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder={isLoginMode ? "Enter Your Password" : "Create Your Password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {error && <div className="error-message">{error}</div>}
                <div className="remember-row">
                    <label><input type="checkbox" /> Remember Me</label>
                    {isLoginMode && <a href="#" className="forgot-link">Forgot Password?</a>}
                </div>
                <button className="submit-btn" onClick={handleSubmit}>{isLoginMode ? "Log In" : "Sign Up"}</button>
                <p className="toggle-text">
                    {isLoginMode
                        ? "Don’t have an account? "
                        : "Have an account? "}
                    {/* <span onClick={toggleMode}> */}
                    <span onClick={() => toggleMode(!isLoginMode)}>
                        {isLoginMode ? "Sign up for free." : "Log in."}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default LoginSignupModal;
