import React from "react";
import "./HowItWorks.css";
import card1 from "../../assets/card1.png"
import card2 from "../../assets/card2.png"
import card3 from "../../assets/card3.png"
import CardTemplate from "../../assets/CardTemplate.png"
import leaftopleft from "../../assets/leaftopleft.png"
import dotsbottomleft from "../../assets/dotsbottomleft.png"


const HowItWorks = () => {
    return (
        <div className="how-it-works-wrapper">
            <img src={leaftopleft} alt="Leaf" className="leaf-top-left" />
            <img src={dotsbottomleft} alt="Dots" className="dots-bottom-left" />
            {/* <img src={leafright} alt="Leaf Right" className="leaf-right" /> */}

            <div className="how-it-works">
                <div className="how-it-works-left">
                    <h3 className="section-title">HOW IT WORKS</h3>
                    <p className="section-subtitle">Create In 3 Simple Steps</p>

                    <div className="step-card">
                        <div className="step-icon purple-bg"><img src={card1} alt="Template" /></div>
                        <div>
                            <h4>Pick A Template</h4>
                            <p>Select from a variety of stunning designs.</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="step-icon purple-bg"><img src={card2} alt="Customize" /></div>
                        <div>
                            <h4>Customise Your Card</h4>
                            <p>Add / Edit text, images, and personal touches.</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="step-icon purple-bg"><img src={card3} alt="Download" /></div>
                        <div>
                            <h4>Download Or Share</h4>
                            <p>Save your design or send it instantly.</p>
                        </div>
                    </div>
                </div>

                <div className="how-it-works-right">
                    {/* <div className="img-top-left">
                        <img src={card1} alt="Card 1" />
                    </div> */}
                    {/* <div className="img-bottom-left">
                        <img src={card2} alt="Card 2" />
                    </div> */}
                    <div className="img-right">
                        <img src={CardTemplate} alt="Card 3" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
