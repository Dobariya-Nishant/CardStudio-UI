import React, { useState, useEffect } from "react";
import "./LoginSignupModal.css";
import google from "../../assets/google.png"
import facebooks from "../../assets/facebooks.png"
import apple from "../../assets/apple.png"
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from "../../utils/networkRequest";
import { useNavigate } from "react-router-dom";

const LoginSignupModal = ({ isOpen, onClose, isLoginMode, toggleMode }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isFormValid, setIsFormValid] = useState(true);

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
            const endpoint = isLoginMode ? API_ENDPOINTS.LOGIN : API_ENDPOINTS.SIGNUP;
            const response = await networkRequest("POST", endpoint, {
                email,
                password,
            });

            if (response.statusCode === 200) {
                console.log("Auth successful", response.data);
                if (!response?.data?.session?.token) {
                    throw new Error("Token not found!");
                }
                localStorage.setItem("token", response.data.session.token);
                localStorage.setItem("user", JSON.stringify(response.data));
                navigate("/");
                onClose();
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
                    <button className="google"> <img src={google} alt="Google" />Log in with Google</button>
                    <button className="facebook"> <img src={facebooks} alt="facebook" />Log in with Facebook</button>
                    <button className="apple"> <img src={apple} alt="apple" />Log in with Apple</button>
                </div>
                <div className="divider">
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
                    <span onClick={toggleMode}>
                        {isLoginMode ? "Sign up for free." : "Log in."}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default LoginSignupModal;
