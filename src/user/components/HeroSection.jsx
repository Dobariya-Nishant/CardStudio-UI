import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <h1>CREATE STUNNING DESIGNS IN MINUTES FROM SOCIAL MEDIA POSTS TO WEDDING INVITES!</h1>
                <p>
                    Easily make personalised digital cards online with Greetings Cards.
                    Find the perfect card for every <br /> occasion, crafted with Greetings Cards care to express what words alone cannot.
                </p>
                <div className="hero-buttons">
                    <button className="start-btn">Start For Free</button>
                    <button className="explore-btn">Explore Template</button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
