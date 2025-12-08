import React from "react";
import Footer from "../components/Footer";
import "./Help.css";
import { FiSearch } from "react-icons/fi";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import gifttopleft from "../../assets/gifttopleft.png"
import featurerightbottom from "../../assets/featurerightbottom.png"

const Help = () => {
    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>HOW CAN WE HELP?</h1>
                    <div className="help-header">
                        <div className="help-search">
                            <div className="search-box">
                                <FiSearch className="search-icon" />
                                <input type="text" placeholder="Search Here..." />
                            </div>
                            <button className="search-btn">Search</button>
                        </div>
                    </div>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
                {/* </div> */}
                <div className="common-topics">
                    <h2>COMMON TOPICS</h2>
                    <div className="topics-grid">
                        <div className="topic-card">Getting Started</div>
                        <div className="topic-card">AI Video Generation</div>
                        <div className="topic-card">Editing Cards</div>
                        <div className="topic-card">Sellers & Marketplace</div>
                        <div className="topic-card">Billing & Plans</div>
                        <div className="topic-card">Account & Settings</div>
                    </div>

                    <p className="contact-text">
                        Still have any questions?
                        <a href="/contact" className="contact-link">
                            Contact Us
                        </a>
                        and we’ll be happy to help
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
};
export default Help;
