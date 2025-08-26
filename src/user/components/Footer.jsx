import React from "react";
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
                        <li>Birthday Cards</li>
                        <li>Thank You</li>
                        <li>Anniversary</li>
                        <li>Holidays</li>
                        <li>Get Well</li>
                        <li>New Baby</li>
                        <li>Business</li>
                    </ul>
                </div>
                <div>
                    <h3>Templates (P2)</h3>
                    <ul>
                        <li>Logo</li>
                        <li>Social Media Post</li>
                        <li>Education</li>
                        <li>For Work</li>
                        <li>Video - in phase 2</li>
                        <li>Marketing</li>
                        <li>Cards & Invitations</li>
                    </ul>
                </div>
                <div>
                    <h3>Company</h3>
                    <ul>
                        <li>About Us</li>
                        <li>Blog</li>
                        <li>FAQ</li>
                        <li>Privacy Policy</li>
                        <li>Terms and Condition</li>
                    </ul>
                </div>
                <div>
                    <h3>Supports</h3>
                    <ul>
                        <li>Contact Us</li>
                        <li>Help</li>
                        <li>Premium Feature</li>
                        <li>Design Guidelines</li>
                    </ul>
                </div>
            </div>

            <hr className="divider" />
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
