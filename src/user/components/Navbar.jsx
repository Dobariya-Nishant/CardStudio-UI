import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    return (
        <div className="navbar">
            <div className="menu-icon" onClick={toggleMenu}>
                ☰
            </div>
            <ul className={`nav-links ${isMenuOpen ? "show" : ""}`}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/template">Template (P2)</Link></li>
                <li><Link to="/greeting-cards">Greeting Cards</Link></li>
                <li><Link to="/trending">Trending</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/manage-event">Manage Your Event</Link></li>
                <li><Link to="/buy-gift">Buy A Gift</Link></li>
            </ul>
        </div>
    );
};

export default Navbar;

