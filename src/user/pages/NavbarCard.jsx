import React, { useState, useRef, useEffect, useContext } from "react";
import { GlobalContext } from '../../context/global.state';
import './NavbarCard.css';
import { Link } from "react-router-dom";

import Templates from "../../assets/GreetingCard/Templates.png"
import Elements from "../../assets/GreetingCard/Elements.png"
import Uploads from "../../assets/GreetingCard/Uploads.png"
import Text from "../../assets/GreetingCard/Text.png"
import Draw from "../../assets/GreetingCard/Draw.png"
import Project from "../../assets/GreetingCard/Project.png"
import Background from "../../assets/GreetingCard/Background.png"
import AIVideo from "../../assets/GreetingCard/AIVideo.png"

import logocard from "../../assets/logocard.png"
import menu from "../../assets/menu.png"
import leftarrow from "../../assets/leftarrow.png"
import rightarrow from "../../assets/rightarrow.png"
import filedownload from "../../assets/filedownload.png"
import profile from "../../assets/profile.png"
import share from "../../assets/share.png"
import sharemini from "../../assets/sharemini.png"
import dropdown from "../../assets/dropdown.png"
import privieweye from "../../assets/privieweye.png"


const NavbarCard = ({ activeSection, setActiveSection, onShareClick }) => {
    //const [activeSection, setActiveSection] = useState("template");
    const menuItems = [
        { id: "template", label: "Templates", icon: Templates },
        { id: "elements", label: "Elements", icon: Elements },
        { id: "uploads", label: "Uploads", icon: Uploads },
        { id: "text", label: "Text", icon: Text },
        // { id: "draw", label: "Draw", icon: Draw },
        { id: "project", label: "Project", icon: Project },
        { id: "background", label: "Background", icon: Background },
        { id: "video-generate", label: "AI Video", icon: AIVideo },
    ];

    const [showMenu, setShowMenu] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const menuRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const { setSaveCanvasTrigger } = useContext(GlobalContext);
    const handleSaveClick = () => {
        if (typeof setSaveCanvasTrigger === "function") {
            setSaveCanvasTrigger((prev) => !prev);
        } else {
            console.error("setSaveCanvasTrigger is not a function");
        }
        //setSaveCanvasTrigger(true);
    };


    return (
        <div className="navbar-card">
            <div className="navbar-left">
                <div className="logo">
                    <img src={logocard} alt="logocard" />
                </div>
                <div className="nav-icons">
                    <button
                        className="icon-btn menu"
                        onClick={() => setShowMenu(!showMenu)}>
                        <img src={menu} alt="menu" />
                    </button>
                    {showMenu && (
                        <div className="popup-menu">
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/template">Template(P2)</Link></li>
                                <li><Link to="/greeting-cards">Greetings Cards</Link></li>
                                <li><Link to="/trending">Trending</Link></li>
                                <li><Link to="/pricing"></Link>Pricing</li>
                                <li><Link to="/manage-event"></Link>Manage Your Event</li>
                                <li><Link to="/buy-gift"></Link>Buy A Gift</li>
                            </ul>
                        </div>
                    )}
                    {/* <button className="icon-btn arrow"><img src={leftarrow} alt="leftarrow" /></button>
                    <button className="icon-btn arrow"><img src={rightarrow} alt="rightarrow" /></button>
                    <button className="icon-btn fileupload" onClick={handleSaveClick}><img src={filedownload} alt="filedownload" /></button> */}
                </div>
            </div>
            <div className="navbar-center">
                <div className="menu-section">
                    <ul>
                        {menuItems.map(({ id, label, icon }) => (
                            <li
                                key={id}
                                className={activeSection === id ? "active-menu-item" : ""}
                                onClick={() => setActiveSection(id)}
                            >
                                <img src={icon} alt={label} />
                                <span>{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="navbar-right">
                {/* <button className="preview-btn">
                    <img src={privieweye} alt="preview" /> Preview
                </button>
                <button className="download-btn">Download</button> */}
                <button className="customise-btn">Upgrade to Premium</button>
                <button className="share-btn" onClick={onShareClick}>
                    <img src={sharemini} alt="share" />Share
                </button>
                <button
                    className="profile-btn"
                    onClick={() => setShowProfile(!showProfile)}>
                    <img src={profile} alt="profile" className="profile-img" />
                    <img src={dropdown} alt="dropdown" className="dropdown-icon" />
                </button>
                {showProfile && (
                    <div className="popup-profile">
                        <h3>Your Account</h3>
                        <ul>
                            <li>Account Setting</li>
                            <li>Manage Premium Plan</li>
                            <li>Your Orders</li>
                            <li>My Favourite</li>
                            <li>Trash</li>
                            <li>Sign Out</li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NavbarCard;
