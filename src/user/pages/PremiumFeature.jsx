import React from "react";
import Footer from "../components/Footer";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import leafImg from "../../assets/leafImg.png"
import "./PremiumFeature.css"
import dashboard from "../../assets/dashboard.png";
import { FaMagic, FaFolderOpen, FaGlobe, FaChartLine, FaStore, FaCheckCircle } from "react-icons/fa";

const PremiumFeature = () => {
    const data = [
        ["1, 5, or 10 AI Video + Card bundles", "yes", "no", "no"],
        ["No subscription", "yes", "no", "no"],
        ["Instant downloads", "yes", "no", "no"],
        ["Watermark-free exports", "yes", "no", "no"],
        ["Unlimited card creation", "no", "yes", "no"],
        ["25 AI video generations", "no", "yes", "no"],
        ["Premium templates", "no", "yes", "no"],
        ["Cloud storage", "no", "yes", "no"],
        ["Priority support", "no", "yes", "no"],
        ["Global storefront", "no", "no", "yes"],
        ["Unlimited listings", "no", "no", "yes"],
        ["Analytics & payouts", "no", "no", "yes"],
        ["Activate integration", "no", "no", "yes"],
        ["Verified Seller Badge", "no", "no", "yes"],
    ];

    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>PREMIUM FEATUER</h1>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                <div className="pricing-section">
                    <h2 className="pricing-title">CHOOSE THE PERFECT PLAN FOR YOU</h2>
                    <div className="pricing-cards">
                        <div className="plan-card free">
                            <h3>Pay-as-you-go Plan</h3>
                            <p className="price">
                                $4.99 / <span> pack</span>
                            </p>
                            <p className="desc">Users who only need to create occasionally or test our AI features without committing to a monthly plan.</p>
                            <h4>What you get:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li>Access to the full design editor</li><hr />
                                <li>1, 5, or 10 AI Video + Card bundles</li><hr />
                                <li>Instant delivery of high-quality exports</li><hr />
                                <li>Watermark-free results (for purchased credits)</li>
                            </ul>

                            <h4>Benefits for Buyers / Creators:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li>No subscription needed — pay only when you create</li><hr />
                                <li>Great for one-time events (birthdays, weddings, corporate greetings)</li><hr />
                                <li>Predictable costs with no hidden fees</li><hr />
                                <li>Try advanced AI tools before subscribing</li>
                            </ul>

                            <div className="button-wrapper" style={{ marginTop: "315%" }}>
                                <button className="start-btn">Get Started Now</button>
                            </div>
                        </div>

                        <div className="plan-card pro">
                            <h3>Premium Creator Plan</h3>
                            <p className="price">
                                $19 /<span> month</span> or <strong>$171 /</strong> <span>year(save 25%)</span>
                            </p>
                            <p className="desc">Frequent users, influencers, small brands, and content creators who want unlimited creativity.</p>
                            <h4>What you get:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li> Everything in Free & Pay-as-you-Go</li><hr />
                                <li> Unlimited card creation and editing</li><hr />
                                <li> 25 AI photo-to-video conversions per month</li><hr />
                                <li> Access to premium templates, fonts & animations</li><hr />
                                <li> Cloud storage for unlimited projects</li><hr />
                                <li> No watermarks on exports</li><hr />
                                <li> Access to music & animation libraries</li><hr />
                                <li> Priority email support</li><hr />
                                <li> Early access to new creative features</li>
                            </ul>

                            <h4>Benefits for Buyers / Creators:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li> Unlimited freedom — create without limits or per-use cost</li><hr />
                                <li> Professional-grade results — perfect for personal branding or digital gifts</li><hr />
                                <li> Always backed up — store projects safely in the cloud</li><hr />
                                <li> Be first — early access to new AI models and design features</li><hr />
                                <li> Fast help — priority email support for faster resolutions</li>
                            </ul>
                            <div className="button-wrapper" style={{ marginTop: "173%" }}>
                                <button className="start-btn">Get Started Now</button>
                            </div>
                        </div>

                        <div className="plan-card business">
                            <h3>Seller & Business Plan</h3>
                            <p className="price">
                                $34.99 / <span> month</span> or <strong>$315 /</strong> <span>year(save 25%)</span>
                            </p>
                            <p className="desc">Designers, artists, and small businesses who want to sell digital or physical cards, AI videos, and custom templates globally.</p>
                            <h4>What you get:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li> Personalized seller storefront on CardStudio.io</li><hr />
                                <li> Unlimited product listings (digital & physical)</li><hr />
                                <li> Secure global payments & automatic payouts</li><hr />
                                <li> Order & inventory management dashboard</li><hr />
                                <li> Buyer analytics (views, clicks, sales data)</li><hr />
                                <li> Verified Seller Badge for trust & visibility</li><hr />
                                <li> Marketplace integration with Activatree</li><hr />
                                <li> Access to seller promotions & seasonal campaigns</li><hr />
                                <li> Dedicated seller support</li>
                            </ul>

                            <h4>Benefits for Buyers / Creators:</h4>
                            <ul className="true" style={{ marginTop: "10%" }}>
                                <li> Sell globally — reach customers through CardStudio.io & Activatree</li><hr />
                                <li> Zero setup hassle — built-in e-commerce tools, no extra website needed</li><hr />
                                <li> Keep more profits — low transaction fees and instant payouts</li><hr />
                                <li> Know your audience — detailed sales insights help you grow faster</li><hr />
                                <li> Verified Seller Badge — builds trust & boosts visibility</li><hr />
                                <li> Promotional boosts — appear in seasonal campaigns and featured listings</li><hr />
                                <li> More choices — access unique, handcrafted, or AI-generated cards from global creators</li><hr />
                                <li> Secure checkout — trusted payments and data protection</li><hr />
                                <li> Verified sellers — clear trust indicators and authentic ratings</li><hr />
                                <li> Special deals — seasonal discounts, gift packs, and exclusive bundles</li>
                            </ul>
                            <div className="button-wrapper">
                                <button className="start-btn">Get Started Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            

            <div className="premium-container">
                <h2 className="premium-heading">COMPARE FEATURES</h2>

                <div className="feature-table">
                    <div className="table-header">
                        <div className="table-cell key-feature">Key Features</div>
                        <div className="table-cell">Pay-as-you-go</div>
                        <div className="table-cell">Premium Creator</div>
                        <div className="table-cell">Seller & Business</div>
                    </div>

                    {data.map((row, index) => (
                        <div className="table-row" key={index}>
                            <div className="table-cell key-feature">{row[0]}</div>
                            <div className="table-cell">
                                {row[1] === "yes" ? "✔️" : "❌"}
                            </div>
                            <div className="table-cell">
                                {row[2] === "yes" ? "✔️" : "❌"}
                            </div>
                            <div className="table-cell">
                                {row[3] === "yes" ? "✔️" : "❌"}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="addons-container">
                {/* Add-ons Section */}
                <h2 className="addons-heading">ADD-ONS FEATURES</h2>
                <div className="addons-grid">
                    <div className="addon-box">
                        <FaMagic className="addon-icon" />
                        <h4>50 Extra AI Conversions</h4>
                        <p>Add more monthly credits</p>
                        <span className="price">+$5 / month</span>
                    </div>

                    <div className="addon-box">
                        <FaFolderOpen className="addon-icon" />
                        <h4>Features Listing</h4>
                        <p>Get more visibility in marketplace</p>
                        <span className="price">+$10 / month</span>
                    </div>

                    <div className="addon-box">
                        <FaGlobe className="addon-icon" />
                        <h4>Custom Domain</h4>
                        <p>Build your own brand identity</p>
                        <span className="price">+$10 / month</span>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="addons-container">
                <h2 className="benefits-heading">BENEFITS FOR SELLER & BUSINESSES</h2>
                <div className="benefits-grid">
                    <div className="benefits-left">
                        <div className="benefit-item">
                            <FaStore className="benefit-icon" />
                            <p>Sell digital and physical cards globally.</p>
                        </div>
                        <div className="benefit-item">
                            <FaChartLine className="benefit-icon" />
                            <p>Reach new buyers through CardStudio.io and Activatree.</p>
                        </div>
                        <div className="benefit-item">
                            <FaFolderOpen className="benefit-icon" />
                            <p>Manage products, payments, and deliveries in one dashboard.</p>
                        </div>
                    </div>

                    <div className="benefits-center">
                        <img src={dashboard} alt="Dashboard" className="benefits-image" />
                    </div>

                    <div className="benefits-right">
                        <div className="benefit-item">
                            <FaCheckCircle className="benefit-icon" />
                            <p>Get verified and featured in seasonal promotions.</p>
                        </div>
                        <div className="benefit-item">
                            <FaChartLine className="benefit-icon" />
                            <p>Access detailed insights on sales and engagement.</p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default PremiumFeature;
