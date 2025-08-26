import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaThLarge, FaBox, FaLayerGroup, FaChevronDown, FaRegAddressCard, FaEnvelopeOpenText } from 'react-icons/fa';
import CardLogo from '../../assets/Admin/CardLogo.png';
import '../../assets/Admin/AdminSidebar.css';

const AdminSidebar = () => {
    const [showCards, setShowCards] = useState(false);
    const [showCategory, setShowCategory] = useState(false);

    return (
        <div className="admin-sidebar">
            <div className="logo">
                <img src={CardLogo} alt="Logo" className="sidebar-logo" />
            </div>

            <nav>
                <NavLink to="/admin/dashboard" className="nav-link">
                    <FaThLarge className="icon" /> Dashboard
                </NavLink>

                <NavLink to="/admin/TrendingCards" className="nav-link">
                    <FaRegAddressCard className="icon" /> Trending Cards
                </NavLink>

                <NavLink to="/admin/LatestGreetingCards" className="nav-link">
                    <FaEnvelopeOpenText className="icon" /> Latest Greeting Cards
                </NavLink>

                <div className="nav-section">
                    <div className="nav-title" onClick={() => setShowCards(!showCards)}>
                        <FaBox className="icon" />
                        Cards
                        <FaChevronDown className={`dropdown-icon ${showCards ? 'rotate' : ''}`} />
                    </div>
                    {showCards && (
                        <div className="submenu">
                            <NavLink to="/admin/AddCards" className="sub-link">Add Cards</NavLink>
                            <NavLink to="/admin/AllCards" className="sub-link">All Cards</NavLink>
                        </div>
                    )}
                </div>

                <div className="nav-section">
                    <div className="nav-title" onClick={() => setShowCategory(!showCategory)}>
                        <FaLayerGroup className="icon" />
                        Category
                        <FaChevronDown className={`dropdown-icon ${showCategory ? 'rotate' : ''}`} />
                    </div>
                    {showCategory && (
                        <div className="submenu">
                            <NavLink to="/admin/MainCategory" className="sub-link">Main Category</NavLink>
                            <NavLink to="/admin/SubCategory" className="sub-link">Sub Category</NavLink>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default AdminSidebar;
