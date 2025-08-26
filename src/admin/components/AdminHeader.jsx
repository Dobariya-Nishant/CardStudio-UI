import React, { useState, useEffect } from 'react';
import { FaBell } from 'react-icons/fa';
import Profileavatar from '../../assets/Admin/Profileavatar.png';
import '../../assets/Admin/AdminHeader.css';
import { useNavigate } from 'react-router-dom';
import API_ENDPOINTS from '../../api/apiConfig';
import { networkRequest } from '../../utils/networkRequest';

const AdminHeader = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [adminData, setAdminData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedAdminData = localStorage.getItem("adminData");
        if (storedAdminData) {
            setAdminData(JSON.parse(storedAdminData));
        }
    }, []);


    const handleLogout = async (e) => {
        try {
            e.preventDefault()
            const response = await networkRequest("DELETE", API_ENDPOINTS.AD_LOGOUT);
            if (response.statusCode === 200 || response.statusCode === 201) {
                console.log("response", response);
                localStorage.removeItem("token");
                localStorage.removeItem("adminData");
                localStorage.setItem("logoutMessage", "You have successfully logged out!");
                // navigate("/admin/login");
                // window.history.replaceState(null, "", "/admin/login");
                navigate("/admin", { replace: true });
            } else {
                console.log("error");
                console.error("Logout failed with response:", response.data?.message || "Unknown error");
            }
        } catch (error) {
            if (error.response) {
                console.error("Server response error:", error.response.data);
            }
        }
    };


    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    return (
        <header className="admin-header">
            <input type="text" placeholder="Search here..." className="admin-search" />
            <div className="admin-right">
                <FaBell className="admin-icon" />
                <div className="admin-profile" onClick={toggleDropdown}>
                    <img src={Profileavatar} alt="Admin" className="admin-avatar" />
                    <div className="admin-info">
                        <p className="admin-name">{adminData?.user?.email || ""}</p>
                        <span className="admin-role">{adminData?.user?.role || "Admin"} ▼</span>
                    </div>
                </div>
                {showDropdown && (
                    <div className="admin-dropdown">
                        <button className="logout-button" onClick={handleLogout}>Logout</button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default AdminHeader;
