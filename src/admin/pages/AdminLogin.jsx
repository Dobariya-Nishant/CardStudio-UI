import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../assets/Admin/AdminLogin.css';
import AdminLogo from '../../assets/Admin/AdminLogo.svg';
import API_ENDPOINTS from '../../api/apiConfig';
import { networkRequest } from '../../utils/networkRequest';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // useEffect(() => {
    //     const token = localStorage.getItem('token');
    //     if (token) {
    //         navigate('/admin/dashboard', { replace: true });
    //     }
    // }, []);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(email)) {
            newErrors.email = 'Enter a valid email address';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        }

        return newErrors;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            try {
                const response = await networkRequest("POST", API_ENDPOINTS.AD_LOGIN, { email, password }, {}, {}, {}, true);
                if (response.statusCode === 200 && response?.data?.accesstoken) {
                    localStorage.setItem("token", response.data.accesstoken);
                    localStorage.setItem("adminData", JSON.stringify(response.data));
                    navigate("/admin/dashboard", { replace: true });
                } else {
                    setErrors({ general: "Invalid response from server" });
                }
            } catch (error) {
                console.error("Login API error:", error);
                const message = error?.response?.data?.message || "Login failed. Please try again.";
                setErrors({ general: message });
            }
            // if (email === 'admin@cardstudio.com' && password === 'admin123') {
            //     if (rememberMe) {
            //         localStorage.setItem('adminRemember', email);
            //     }
            //     localStorage.setItem('adminToken', 'your_token_here');
            //     navigate('/admin/dashboard', { replace: true });
            // } else {
            //     setErrors({ general: 'Invalid email or password' });
            // }
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-logo">
                <img src={AdminLogo} alt='Card Studio Logo' />
            </div>

            <div className="admin-login-box">
                <h2>LOG IN</h2>
                <form onSubmit={handleLogin} noValidate>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <p className="error">{errors.email}</p>}
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errors.password && <p className="error">{errors.password}</p>}
                    {errors.general && <p className="error">{errors.general}</p>}
                    <div className="admin-options">
                        <label className="custom-checkbox-label">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={() => setRememberMe(!rememberMe)}
                            />
                            <div>Remember</div>
                            <div>Me</div>
                        </label>
                        <a href="#" className="forgot-link">Forgot Password?</a>
                    </div>

                    <button type="submit">Log In</button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
