import React from "react";
import Footer from "../components/Footer";
import "./ContactUS.css";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import gifttopleft from "../../assets/gifttopleft.png"
import featurerightbottom from "../../assets/featurerightbottom.png"
import Call from "../../assets/Call.png"
import Emails from "../../assets/Emails.png"
import Address from "../../assets/Address.png"

const ContactUS = () => {
    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>CONTACT US</h1>
                    <p>Home &gt; Contact us</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                <img src={gifttopleft} alt="Leaf" className="contact-leaf-top-left" />
                <div className="contact-page">
                    <div className="contact-container">
                        <div className="contact-left">
                            <div className="contact-left-inner">
                                <h2>LET’S GET IN TOUCH</h2>
                                <div className="contact-item">
                                    <div className="icon-circle">
                                        <img src={Call} alt="Call" />
                                    </div>
                                    <div>
                                        <h4>Call Us</h4>
                                        <p>+1 (012) 345 - 6789</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="icon-circle">
                                        <img src={Emails} alt="Emails" />
                                    </div>
                                    <div>
                                        <h4>Email</h4>
                                        <p>info@greetingscards.com</p>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="icon-circle">
                                        <img src={Address} alt="Address" />
                                    </div>
                                    <div>
                                        <h4>Address</h4>
                                        <p>2020 Genesee Ave, California, United States, 92123</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="contact-right">
                            <div className="form-row">
                                <input type="text" placeholder="First Name" />
                                <input type="text" placeholder="Last Name" />
                            </div>
                            <div className="form-row">
                                <input type="text" placeholder="Email Address" />
                                <input type="text" placeholder="Phone Number" />
                            </div>
                            <textarea placeholder="How can we help?"></textarea>
                            <button className="send-btn">Send your message</button>
                        </div>
                    </div>
                    {/* <img src={gifttreerightbottom} alt="Leaf" className="leaf-bottom" /> */}
                    <img src={featurerightbottom} alt="Leaf" className="faq-featurerightbottom" />
                </div>
            </div>
            <Footer />
        </>
    );
};
export default ContactUS;
