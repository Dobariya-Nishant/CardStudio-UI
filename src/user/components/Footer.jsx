import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import leftflower from "../../assets/leftflower.png";
import rightflower from "../../assets/rightflower.png";
import Facebook from "../../assets/Facebook.png";
import Instagram from "../../assets/Instagram.png";
import FiX from "../../assets/FiX.png";
import LinkedinIn from "../../assets/LinkedinIn.png";
import logocard from "../../assets/logocard.png";

const Footer = () => {
    return (
        <footer className="footer">
            <img src={leftflower} alt="left" className="flower-left" />
            <img src={rightflower} alt="right" className="flower-right" />
            <div className="footer-columns">
                <div>
                    <h3>Greeting Cards</h3>
                    <ul>
                        <li><Link to="/greeting-cards">Birthday Cards</Link></li>
                        <li><Link to="/greeting-cards">Thank You</Link></li>
                        <li><Link to="/greeting-cards">Anniversary</Link></li>
                        <li><Link to="/greeting-cards">Holidays</Link></li>
                        <li><Link to="/greeting-cards">Get Well</Link></li>
                        <li><Link to="/greeting-cards">New Baby</Link></li>
                        <li><Link to="/greeting-cards">Business</Link></li>
                    </ul>
                </div>
                <div>
                    <h3>Templates (P2)</h3>
                    <ul>
                        <li><Link to="/greeting-cards">Logo</Link></li>
                        <li><Link to="/greeting-cards">Social Media Post</Link></li>
                        <li><Link to="/greeting-cards">Education</Link></li>
                        <li><Link to="/greeting-cards">For Work</Link></li>
                        <li><Link to="/greeting-cards">Video - in phase 2</Link></li>
                        <li><Link to="/greeting-cards">Marketing</Link></li>
                        <li><Link to="/greeting-cards">Cards & Invitations</Link></li>
                    </ul>
                </div>
                <div>
                    <h3>Company</h3>
                    <ul>
                        <li><Link to="/about-us">About US</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link to="/terms-and-condition">Terms and Condition</Link></li>
                    </ul>
                </div>
                <div>
                    <h3>Supports</h3>
                    <ul>
                        <li><Link to="/contact-us">Contact Us</Link></li>
                        <li><Link to="/help">Help</Link></li>
                        <li><Link to="/premium-feature">Premium Feature</Link></li>
                        <li><Link to="/design-guidelines">Design Guidelines</Link></li>
                    </ul>
                </div>
            </div>
            <hr className="footer-line"></hr>
            {/* <hr className="divider" /> */}
            <div className="footer-logo-section">
                <img src={logocard} alt="Card Studio" className="logo-card" />
                <div className="logo-links">
                    <span>Refer a Friend</span>
                    <span>Suggest an Improvement</span>
                    <span>Copyright © 2025 Card Studio</span>
                </div>
            </div>
            <div className="bottom-section">
                <div className="social-icons">
                    <img src={Facebook} alt="facebook" />
                    <img src={Instagram} alt="instagram" />
                    <img src={FiX} alt="fix" />
                    <img src={LinkedinIn} alt="linkedinIn" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
