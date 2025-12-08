import React from "react";
import "./PricingPlans.css";
import leafImg from "../../assets/leafImg.png";

const PricingPlans = () => {
    return (
        <div className="pricing-section">
            <h2 className="pricing-title">SELECT A PLAN THAT FITS YOU BEST</h2>
            <div className="pricing-cards">
                {/* Free Plan */}
                <div className="plan-card free">
                    <h3>Free Plan</h3>
                    <p className="price">
                        $0 <span>/ month</span>
                    </p>
                    <p className="desc">Access essential features with a watermark.</p>
                    <ul className="true">
                        <li>A selection of free templates and cards to get started.</li><hr />
                        <li>Purchase additional tools, templates, and services as needed.</li><hr />
                        <li>Remove watermarks and unlock premium tools with pay-as-you-go options.</li>
                    </ul>
                    <div className="button-wrapper">
                        <button className="start-btn">Get Started Now</button>
                    </div>
                </div>

                {/* Pro Plan */}
                <div className="plan-card pro">
                    <h3>Pro Plan</h3>
                    <p className="price">
                        $10 <span>/ month</span> or <strong>$99</strong> <span>/ year</span>
                    </p>
                    <p className="desc">
                        Perfect for individual users who want more creative freedom.
                    </p>
                    <ul className="true">
                        <li> Advanced editing tools with no watermarks.</li><hr />
                        <li> Access to all cards – Unlock the full library of designs and templates.</li><hr />
                        <li>
                            Access to most editing features, with select premium tools
                            (e.g., foreign languages, direct social media upload available for
                            additional purchase.)
                        </li>
                    </ul>
                    <div className="button-wrapper">
                        <button className="start-btn">Get Started Now</button>
                    </div>
                </div>

                {/* Team Plan */}
                <div className="plan-card business">
                    <h3>Team/Business Plan</h3>
                    <p className="price">
                        $30 <span>/ month</span> or <strong>$299</strong> <span>/ year</span>
                    </p>
                    <p className="desc">
                        Designed for teams and businesses to collaborate efficiently.
                    </p>
                    <ul className="true">
                        <li> Includes all Pro Plan features plus advanced team collaboration tools.</li><hr />
                        <li> Access to all cards – Get unlimited access to the full collection of templates and designs.</li><hr />
                        <li> Manage Your Event – Create, plan, and design event materials effortlessly.</li><hr />
                        <li> Collaborate with Your Team – Work together seamlessly with shared access, real-time editing, and workflow management.</li>
                    </ul>
                    <div className="button-wrapper">
                        <button className="start-btn">Get Started Now</button>
                    </div>
                </div>
            </div>

            {/* <img src={leafImg} alt="Leaf Decoration" className="leaf-decor" /> */}
        </div>
    );
};

export default PricingPlans;
