import React from "react";
import Footer from "../components/Footer";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>Privacy Policy</h1>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                <div className="privacy-content">
                    <p className="intro-text">
                        Welcome to CardStudio.io (“CardStudio,” “we,” “us,” or “our”). Your privacy is very
                        important to us. This Privacy Policy explains how we collect, use, store, and share
                        information when you use CardStudio.io, including its connected platforms such as
                        Activatar. By using CardStudio, you agree to this Privacy Policy.
                    </p>

                    <h2>1. Information We Collect</h2>

                    <h3>Account Information:</h3>
                    <ul>
                        <li>Name, email, username, password.</li>
                        <li>Billing details for subscriptions, Pay-As-You-Go bundles, and optional add-ons.</li>
                    </ul>

                    <h3>Usage Information:</h3>
                    <ul>
                        <li>Device type, browser, IP address.</li>
                        <li>Pages visited and features used.</li>
                        <li>Actions taken within the platform.</li>
                    </ul>

                    <h3>User Content:</h3>
                    <ul>
                        <li>Cards, designs, photos, videos, and AI-generated content.</li>
                        <li>Uploaded content temporarily processed for AI video generation.</li>
                    </ul>

                    <h3>Marketplace Data:</h3>
                    <ul>
                        <li>Seller and buyer information, product listings, shipping info, and order history.</li>
                    </ul>

                    <h3>Cookies & Analytics:</h3>
                    <ul>
                        <li>Cookies and similar tracking tools to improve user experience and monitor usage.</li>
                    </ul>

                    <h2>2. How We Use Your Information</h2>
                    <h3>We use your information to:</h3>
                    <ul>
                        <li>Provide, maintain, and improve CardStudio features.</li>
                        <li>Process payments for subscriptions, Pay-As-You-Go bundles, and add-ons.</li>
                        <li>Enable AI video generation and card exports.</li>
                        <li>Manage marketplace transactions and seller/buyer interactions.</li>
                        <li>Communicate account updates, promotions, and support responses.</li>
                        <li>Analyse trends, monitor platform performance, and prevent fraud.</li>
                    </ul>

                    <h2>3. AI Video Generation & Processing Fees</h2>
                    <ul>
                        <li>AI-generated videos may use third-party services (e.g., Kling AI API)</li>
                        <li>Each video may incur a small processing fee, clearly displayed before purchase.</li>
                        <li>Personal content may be temporarily processed by third-party AI tools to generate video.</li>
                        <li>Fees vary depending on video length, plan type, or purchased add-ons.</li>
                        <li>Users are responsible for reviewing AI-generated content before publishing, sharing, or selling.</li>
                    </ul>

                    <h2>4. Payments & Billing</h2>
                    <ul>
                        <li>Pay-As-You-Go bundles: charged at the time of feature use.</li>
                        <li>Subscription plans (Premium Creator & Seller/Business): billed monthly or yearly.</li>
                        <li>Optional add-ons: billed at the time of purchase.</li>
                        <li>Refunds are not provided for used bundles, accessed digital assets, or completed AI video generations.</li>
                        <li>You may cancel subscriptions anytime; services remain active until the end of the billing cycle.</li>
                    </ul>

                    <h2>5. Marketplace Transactions</h2>
                    <ul>
                        <li>Seller and buyer information is used to process orders, payments, and deliveries.</li>
                        <li>Only necessary data is shared with sellers or third-party services for order fulfillment.</li>
                        <li>CardStudio is not liable for individual marketplace transactions between users.</li>
                    </ul>

                    <h2>6. Data Sharing</h2>
                    <h3>We may share data with:</h3>
                    <ul>
                        <li>Third-party payment processors for billing.</li>
                        <li>AI service providers for video generation.</li>
                        <li>Analytics and advertising partners (anonymized or aggregated).</li>
                        <li>Legal authorities if required by law or to protect rights and safety.</li>
                    </ul>

                    <h2>7. Security of Your Data</h2>
                    <ul>
                        <li>We implement encryption, secure servers, and regular monitoring to protect your data.</li>
                        <li>No system is 100% secure; users acknowledge inherent risks.</li>
                    </ul>

                    <h2>8. Data Retention</h2>
                    <ul>
                        <li>Personal data is retained while your account is active or as needed for legal compliance.</li>
                        <li>Deleted data may remain in backups for a limited period.</li>
                    </ul>

                    <h2>9. Cookies & Tracking</h2>
                    <ul>
                        <li>Used to maintain sessions, remember preferences, and enhance the platform experience.</li>
                        <li>Users can manage or disable cookies via their browser settings.</li>
                    </ul>

                    <h2>10. Third-Party Services</h2>
                    <ul>
                        <li>CardStudio integrates with AI providers, payment processors, analytics platforms, and advertising services.</li>
                        <li>We are not responsible for third-party policies or practices.</li>
                        <li>Users should review the privacy policies of third-party services they use.</li>
                    </ul>

                    <h2>11. Children’s Privacy</h2>
                    <ul>
                        <li>CardStudio is not intended for children under 13.</li>
                        <li>Any data from children under 13 is deleted if identified.</li>
                    </ul>

                    <h2>12. Changes to This Privacy Policy</h2>
                    <ul>
                        <li>We may update this Privacy Policy from time to time.</li>
                        <li>The “Last Updated” date will reflect changes.</li>
                        <li>Continued use after updates indicates acceptance of the revised policy.</li>
                    </ul>

                    <h2>13. Contact Us</h2>
                    <ul>
                        <p>For questions, feedback, or concerns, contact us at:</p>
                        <p style={{ color: "#0083D4" }}>info@cardstudio.com</p>
                        <p style={{ color: "#0083D4" }}>Cardstudio, 500 Terry Francine St. San Francisco, CA 94158</p>
                    </ul>

                </div>
            </div>
            <Footer />
        </>
    );
};

export default PrivacyPolicy;
